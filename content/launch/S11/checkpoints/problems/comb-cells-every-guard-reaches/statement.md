Count the cells of an endless hexagonal grid that all `n` guard bees can reach.

- Every cell is named `(x, y)` with two integers.
- In one step a bee moves from `(x, y)` to one of its six neighbours: `(x+1, y)`, `(x−1, y)`, `(x, y+1)`, `(x, y−1)`, `(x+1, y−1)`, `(x−1, y+1)`.
- Guard `i` sits in cell `(x[i], y[i])` and can reach every cell at most `r[i]` steps away, its own cell too.

Write the function `cellsForAll(n, x, y, r)` (in Python and C: `cells_for_all`). **Return the number of cells that every one of the `n` guards can reach.**
