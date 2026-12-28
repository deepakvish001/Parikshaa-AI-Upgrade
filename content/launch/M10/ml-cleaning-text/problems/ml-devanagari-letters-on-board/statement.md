A painter writes village names in Devanagari on boards. On the board, one cell holds one **visible letter**. The computer stores a name as a list of code points, and one visible letter may need several of them: a consonant, a vowel sign, a dot above.

These rules cut a name into visible letters, from left to right. The first code point always starts a letter. A later code point **stays with the letter before it** when one of these is true:

1. It is a mark: its Unicode category is `Mn` or `Mc`. Vowel signs, nukta, anusvara and the halant `094D` are all marks.
2. It is `200C`, a joiner sign that has no shape of its own.
3. It is a consonant (`0915` to `0939` or `0958` to `095F`) and the code point **just before it** is the halant `094D`.

Every other code point starts a new letter.

**Write `fit_on_board(name, w)`.** `name` is a string and `w` is the number of cells. Return two things: the number of visible letters in the whole name, and the text to paint. If the name has at most `w` letters, paint all of it. If not, paint its first `w - 1` letters and then a full stop `.` in the last cell.

In Python `unicodedata.category(ch)` gives the category of a character. The program around your function turns the code points into a string and back.
