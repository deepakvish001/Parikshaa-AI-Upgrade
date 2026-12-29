**Count the different connected plots of free cells, modulo `10^9 + 7`.** The land has `n` rows and only `m` columns; each cell is **free** (`.`) or a **rock** (`#`).

The rocks repeat a pattern of `p` rows: row `i` of the land (from `0`) looks like row `i mod p` of the pattern. There are exactly `n` rows, so the last copy may be cut off.

A **plot** is one or more free cells that are connected through shared sides. It may have any shape, lie anywhere, and need not touch the first or last row. Plots differ when some cell is in one and not the other.

Write `plotCount(n, m, p, pattern)` (in Python and C: `plot_count`) that returns this count.
