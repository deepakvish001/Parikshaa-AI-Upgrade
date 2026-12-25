The police have placed `n` ransom drop boxes in a line. Box `i` carries a seal number `a[i]`.

The officer in charge takes a run of boxes `l, l+1, ..., r`. The run **checks out** if the XOR of all its seal numbers is equal to the largest seal number in the run.

**Count the runs that check out.**

XOR is the bit-by-bit "exclusive or" (`^` in most languages). For example, `3 ^ 1 ^ 2 = 0`.

Write the function `countRuns(n, a)` (in Python and C: `count_runs`).
