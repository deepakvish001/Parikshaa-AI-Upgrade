For each question, find the first note after which it is known whether two bags are on the same belt.

There are `n` bags and two belts, and nobody knows at first which belt each bag is on. `m` notes arrive one after another. Note number `j` (from `1`) says bags `u` and `v` are on the **same** belt (`S`) or on **opposite** belts (`O`).

If the earlier notes already settle how `u` and `v` compare, the new note is **ignored**, even if it says something else.

**For each of `q` questions `x y`, give that first note number and the letter `S` or `O`, or `-1` if it never becomes known.** When `x = y` the answer is note `0` and `S`.

Write the function `firstKnown(n, notes, asks)` (in Python and C: `first_known`).
