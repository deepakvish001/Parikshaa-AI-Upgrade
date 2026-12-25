A stage crew must cover the floor of a stage before the play. The floor is a grid of `h` rows and `w` columns. Some cells hold a fixed pillar and need no cover. Every other cell must be covered exactly once.

The crew has two kinds of covers. A **mat** covers two free cells that share a side, and it costs nothing. A **patch** covers one free cell, and patching cell `(i, j)` costs `cost[i][j]` rupees. There are enough mats and patches. A pillar cell has `cost[i][j] = -1`, and nothing may lie on it.

**Find the smallest total cost of covering all free cells.**

Write the function `cheapestCover(h, w, cost)` (in Python and C: `cheapest_cover`) that returns this cost.
