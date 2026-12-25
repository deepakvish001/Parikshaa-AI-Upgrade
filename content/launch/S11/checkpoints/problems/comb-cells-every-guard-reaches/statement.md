A giant honeycomb is an endless sheet of six-sided cells. Every cell has a name `(x, y)` with two integers. In one step a bee can move from `(x, y)` to any of its six neighbours:

`(x+1, y)`, `(x−1, y)`, `(x, y+1)`, `(x, y−1)`, `(x+1, y−1)`, `(x−1, y+1)`.

There are `n` guard bees. Guard `i` sits in cell `(x[i], y[i])` and can reach every cell that is at most `r[i]` steps away, its own cell too.

**Count the cells that every one of the `n` guards can reach.**

Write the function `cellsForAll(n, x, y, r)` (in Python and C: `cells_for_all`) that returns this count.
