**You are at the label `s`. Find the label `d` places after it**, or `NONE` if there is no label there. A negative `d` means `d` places before it.

- Labels use the first `k` capital letters.
- They stand in one long row: first all labels of one letter in alphabetical order, then all of two letters, then three, and so on.
- With `k = 3` the row is `A, B, C, AA, AB, AC, BA, BB, BC, CA, ...`.

Write the function `moveLabel(k, s, d)` (in Python and C: `move_label`) that returns the label. There are `q` questions.
