Split a Devanagari name into visible letters and fit it on a board of `w` cells.

The name is a list of code points; a visible letter may need several. Cutting left to right, the first code point starts a letter. A later one **stays with the previous letter** if:

1. It is a mark (Unicode category `Mn` or `Mc`): vowel signs, nukta, anusvara and halant `094D` are all marks.
2. It is `200C`, a joiner with no shape of its own.
3. It is a consonant (`0915` to `0939` or `0958` to `095F`) and the code point **just before** it is the halant `094D`.

Every other code point starts a new letter.

**Write `fit_on_board(name, w)`.** `name` is a string, `w` the number of cells. Return the number of visible letters of the whole name, and the text to paint: the whole name if it has at most `w` letters, else its first `w - 1` letters then a full stop `.`.

In Python `unicodedata.category(ch)` gives the category. The program converts code points to a string and back.
