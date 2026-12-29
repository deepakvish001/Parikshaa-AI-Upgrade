Resize a grid of learned position embeddings to a new grid size by bilinear interpolation.

`table` holds one row for the class token (row 0), then one position of `D` numbers per tile of a `gh` × `gw` grid. The new grid is `nh` × `nw`.

Both grids cover the same photo, each position at the **centre** of its tile. The centre of new row `i` (from 0), in old rows, is

$$u = \left(i + \frac{1}{2}\right) \cdot \frac{gh}{nh} - \frac{1}{2}$$

where a value below 0 becomes 0, and one above `gh - 1` becomes `gh - 1`. Find `v` for new column `j` the same way with `gw`, `nw`. The new position at `(u, v)` mixes the four old ones around it.

With $a$ = `u` rounded down, $f = u - a$, $b$ = `v` rounded down, $g = v - b$:

$$new = (1-f)(1-g) \cdot P_{a,b} + (1-f) \, g \cdot P_{a,b+1} + f (1-g) \cdot P_{a+1,b} + f g \cdot P_{a+1,b+1}$$

A row or column outside the grid has share 0, and is never needed. Each of the `D` numbers is mixed alone. The same rule holds when shrinking, with no extra smoothing.

**Write `stretch_positions(table, old, new)`.** `table` is `(1 + gh * gw, D)`, tiles row by row, left to right. `old` is `(gh, gw)`, `new` is `(nh, nw)`. Return `(1 + nh * nw, D)` in the same order, with row 0 unchanged.
