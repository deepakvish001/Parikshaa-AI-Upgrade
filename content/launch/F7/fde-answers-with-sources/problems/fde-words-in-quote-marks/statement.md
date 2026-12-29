**Write `find_quote(source, quote, least)`: find where a model's quote stands in the source, even if it was copied loosely.**

A helper quoted "a fine of Rs 50"; the rule book says Rs 500. A real quote may still differ in case, quote marks or line breaks, or have three dots for something left out.

Both texts are compared by their **words**:

- A word is a piece of the text between spaces or line breaks, without the characters of `EDGE` at its two ends. The given `EDGE` holds `. , ; : ! ? ( ) [ ]`, all quote marks and `…`. A piece with nothing left is no word.
- Two words are equal if they are the same after `lower()`.

Rules:

1. `...` or `…` in the quote divides it into **parts**. Parts without words do not count.
2. If the quote has fewer than `least` words in all, **return `None`**.
3. The words of a part must stand in the source directly one after the other, as whole words.
4. The first part is taken at the **first** place where it stands, every next part at the first place **after the end** of the part before it. If a part is not found, **return `None`**.

Otherwise **return `[start, end]`**, counted in the characters of `source` as it is: `source[start:end]` begins with the first letter of the first found word and ends with the last letter of the last one, without the `EDGE` characters outside them.
