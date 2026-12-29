A student showed the exam office a screen of the new helper: the rules say, in quote marks, "a fine of Rs 50". The rule book says Rs 500. The words in quote marks looked official, and nobody had checked that they stand in the source.

Now every quote is looked up, and the page marks the place in yellow. The model copies loosely, and that is fine: another case, other quote marks, a line break where the source has a space, or three dots where it left something out.

**Write `find_quote(source, quote, least)`.** Both texts are compared by their **words**. A word is a piece of the text between spaces or line breaks, without the characters of `EDGE` at its two ends; `EDGE` is given in the program and holds `. , ; : ! ? ( ) [ ]`, all quote marks and `…`. A piece with nothing left is no word. Two words are equal if they are the same after `lower()`.

- `...` or `…` in the quote divides it into **parts**. Parts without words do not count.
- If the quote has fewer than `least` words in all, return `None`: two or three common words prove nothing.
- The words of a part must stand in the source one directly after the other, as whole words. The first part is taken at the **first** place where it stands, every next part at the first place **after the end** of the part before it.
- If a part cannot be found this way, return `None`.

Otherwise return `[start, end]`, counted in the characters of `source` as it is: `source[start:end]` begins with the first letter of the first found word and ends with the last letter of the last one, without the `EDGE` characters outside them.
