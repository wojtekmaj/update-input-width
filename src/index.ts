const allowedVariants = ['normal', 'small-caps'];

/**
 * Gets font CSS shorthand property given element.
 *
 * @param {HTMLElement} element Element to get font CSS shorthand property from
 */
export function getFontShorthand(element: HTMLElement): string {
  return element ? getFontShorthandFromStyle(window.getComputedStyle(element)) : '';
}

function getFontShorthandFromStyle(style: CSSStyleDeclaration): string {
  if (style.font) {
    return style.font;
  }

  const isFontDefined = style.fontFamily !== '';

  if (!isFontDefined) {
    return '';
  }

  const fontVariant = allowedVariants.includes(style.fontVariant) ? style.fontVariant : 'normal';

  return `${style.fontStyle} ${fontVariant} ${style.fontWeight} ${style.fontSize} / ${style.lineHeight} ${style.fontFamily}`;
}

let cachedCanvas: HTMLCanvasElement;

function getCanvas() {
  if (!cachedCanvas) {
    cachedCanvas = document.createElement('canvas');
  }

  return cachedCanvas;
}

/**
 * Measures text width given text and font CSS shorthand.
 *
 * @param {string} text Text to measure
 * @param {string} font Font to use when measuring the text
 * @returns {number | null} Width of the text
 */
export function measureText(text: string, font: string): number | null {
  const canvas = getCanvas();
  const context = canvas.getContext('2d');

  // Context type not supported
  if (!context) {
    return null;
  }

  context.font = font;
  const { width } = context.measureText(text);

  return Math.ceil(width);
}

/**
 * Updates input element width to fit its content given input element
 * @param {HTMLInputElement} element
 * @returns {number | null} Width of the input element
 */
export function updateInputWidth(element: HTMLInputElement): number | null {
  if (typeof window === 'undefined' || !element) {
    return null;
  }

  const style = window.getComputedStyle(element);
  const font = getFontShorthandFromStyle(style);
  const text = element.value || element.placeholder;
  const textWidth = measureText(text, font);

  if (textWidth === null) {
    return null;
  }

  let width = textWidth;

  if (style.boxSizing === 'border-box') {
    width +=
      (parseFloat(style.paddingLeft) || 0) +
      (parseFloat(style.paddingRight) || 0) +
      (parseFloat(style.borderLeftWidth) || 0) +
      (parseFloat(style.borderRightWidth) || 0);
  }

  element.style.width = `${width}px`;

  return width;
}

export default updateInputWidth;
