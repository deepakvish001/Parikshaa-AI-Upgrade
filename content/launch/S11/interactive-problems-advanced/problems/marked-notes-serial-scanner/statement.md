Notes have serial numbers `1` to `n`, and exactly `k` of them are **marked**. `ask(l, r)` returns true if at least one note from `l` to `r` is marked. It does not say how many, or which.

**Return the serial numbers of all `k` marked notes, in increasing order.**

Let `L` be the largest integer with `k * 2^L ≤ n`. You may call `ask` at most `k * (L + 3)` times; one more call ends the program with `Too many questions`. The limit holds for every placement of the marked notes.

Write the function `findMarked(n, k)` (in Python and C: `find_marked`).
