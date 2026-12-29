Count the runs of boxes that check out.

- `n` boxes stand in a line. Box `i` has a seal number `a[i]`.
- A run is the boxes `l, l+1, ..., r`.
- A run **checks out** if the XOR of all its seal numbers equals the largest seal number in it.

XOR is the bit-by-bit "exclusive or" (`^` in most languages). For example, `3 ^ 1 ^ 2 = 0`.

Write the function `countRuns(n, a)` (in Python and C: `count_runs`). **Return the number of runs that check out.**
