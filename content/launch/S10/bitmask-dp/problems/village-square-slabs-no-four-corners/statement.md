Count the ways to pave a grid with one-cell and two-cell stones so that four different stones never meet at a point.

- The grid has `r` rows and `c` columns. `#` cells hold a tree and stay. Every `.` cell is covered by exactly one stone.
- A **small stone** covers one cell. A **long slab** covers two cells sharing a side (across or downward). Stones do not overlap or cover trees.
- Rule: **four different stones never meet at one point.** So every `2 × 2` block without a tree must contain at least one long slab completely inside it. Blocks with a tree have no rule.

**Count the pavings.** Two are different if some cell is covered differently: alone in one and paired in the other, or paired with another cell. Print the count modulo `1000000007`.

Write the function `countPavings(r, c, grid)` (in Python and C: `count_pavings`).
