Count the borders of total length exactly `L` in which two patches of the same kind never touch.

There are `n` kinds of patch, and a patch of kind `i` is `len[i]` cm long. You have as many patches of each kind as you want, and join them end to end until the border is **exactly** `L` cm long.

- Two patches of the **same kind may never touch**.
- Kinds are different even when their lengths are equal.
- Order matters: red then blue is not the same border as blue then red.

**Return the number of different borders, modulo `1000000007`.**

Write the function `countBorders(n, L, len)` (in Python and C: `count_borders`) that returns the count.
