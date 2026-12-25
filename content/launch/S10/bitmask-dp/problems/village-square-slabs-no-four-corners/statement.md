The village of Ransi is paving its square. The square is a grid of `r` rows and `c` columns. A cell with `#` holds an old tree and stays as it is. Every cell with `.` must be covered by exactly one stone.

There are two kinds of stone: a **small stone** covers one cell, and a **long slab** covers two cells that share a side (across or downward). Stones do not overlap and do not cover trees.

The elders have one rule: **four different stones must never meet at one point.** So look at every `2 × 2` block of cells that has no tree. At least one long slab must lie completely inside that block. A block with a tree has no rule.

**Count the ways to pave the square.** Two ways are different if some cell is covered by a different stone, that is, alone in one way and paired in the other, or paired with a different cell. Print the count modulo `1000000007`.

Write the function `countPavings(r, c, grid)` (in Python and C: `count_pavings`).
