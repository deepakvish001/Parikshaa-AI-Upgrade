A library labels its books with the first `k` capital letters. The books stand in one long row. First come all labels of one letter, in alphabetical order. Then all labels of two letters, in alphabetical order, then three letters, and so on. With `k = 3` the row is `A, B, C, AA, AB, AC, BA, BB, BC, CA, ...`.

**You are at the book labelled `s`. Find the label of the book `d` places after it.** A negative `d` means `d` places before it. If there is no book there, the answer is `NONE`.

Write the function `moveLabel(k, s, d)` (in Python and C: `move_label`) that returns the label. There are `q` questions.
