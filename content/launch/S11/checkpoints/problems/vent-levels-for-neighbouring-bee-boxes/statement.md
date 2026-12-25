An apiary has `n` bee boxes. Each box has a vent that must be set to one level from `1` to `k`. Setting box `i` to level `j` costs `p[i][j]` (bees of different boxes like different levels, so these costs follow no pattern).

There are `m` shared walls. A wall `u v w` joins boxes `u` and `v`:

- the two levels may differ by **at most** `d`, and
- it costs `w` for **every level** of difference between them.

The same pair of boxes may share more than one wall, and every wall counts.

**Find the smallest total cost of setting all the vents.**

Write the function `leastTrouble(n, k, d, p, walls)` (in Python and C: `least_trouble`) that returns it.
