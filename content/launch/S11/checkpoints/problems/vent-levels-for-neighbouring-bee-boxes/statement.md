Find the smallest total cost of setting a level for every bee box vent.

- There are `n` boxes. Each vent is set to one level from `1` to `k`. Setting box `i` to level `j` costs `p[i][j]`; these costs follow no pattern.
- There are `m` shared walls. A wall `u v w` joins boxes `u` and `v`: their two levels may differ by **at most** `d`, and it costs `w` for **every level** of difference.
- The same pair of boxes may share more than one wall, and every wall counts.

Write the function `leastTrouble(n, k, d, p, walls)` (in Python and C: `least_trouble`). **Return the smallest total cost.**
