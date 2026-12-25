A sorting room has `n` bags and two belts, left and right. Nobody knows yet which belt each bag is on. Then `m` notes arrive, one after another. Note number `j` (counting from `1`) says that bags `u` and `v` are on the **same** belt (`S`) or on **opposite** belts (`O`).

The notes are read in order. If the earlier notes already settle how `u` and `v` compare, the new note is **ignored**, even if it says something else.

For each of `q` questions `x y`: **find the number of the first note after which it is known whether bags `x` and `y` are on the same belt**, and say which of the two it is.

Write the function `firstKnown(n, notes, asks)` (in Python and C: `first_known`). For each question it gives the note number and the letter `S` or `O`, or `-1` if it never becomes known. When `x = y` the answer is note `0` and `S`.
