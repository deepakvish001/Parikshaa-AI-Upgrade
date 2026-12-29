A floor is a grid of `h` rows and `w` columns. Some cells hold a pillar and need no cover. Every other cell must be covered exactly once.

There are two kinds of covers, as many as you need:

- a **mat** covers two free cells that share a side, and costs nothing;
- a **patch** covers one free cell, and patching cell `(i, j)` costs `cost[i][j]` rupees.

A pillar cell has `cost[i][j] = -1`, and nothing may lie on it.

**Find the smallest total cost of covering all free cells.**

Write the function `cheapestCover(h, w, cost)` (in Python and C: `cheapest_cover`) that returns this cost.
