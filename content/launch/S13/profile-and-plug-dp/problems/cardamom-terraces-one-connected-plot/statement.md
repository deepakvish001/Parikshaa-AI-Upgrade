Cardamom grows on long terraces in the Idukki hills. The land is a strip of `n` rows and only `m` columns. Each cell is **free** (`.`) or a **rock** (`#`).

The rocks repeat. A pattern of `p` rows is given, and the land is this pattern again and again: row `i` of the land (from `0`) looks like row `i mod p` of the pattern. The land has exactly `n` rows, so the last copy of the pattern may be cut off.

A trader wants to rent a **plot**: a set of one or more free cells that is connected. Connected means that you can go from any cell of the plot to any other through cells of the plot that share a side. The plot may have any shape. It may lie anywhere on the land, and it does not have to touch the first or the last row.

**Count the different plots, modulo `10^9 + 7`.** Two plots are different when some cell is in one of them and not in the other.

Write the function `plotCount(n, m, p, pattern)` (in Python and C: `plot_count`) that returns this count.
