A model learned to read satellite photos cut into `gh` rows and `gw` columns of tiles. For every tile place it learned a row of `D` numbers, the **position** of that tile. Its position table has one more row at the very top, for the class token, which has no place on the photo.

Now the photos are larger and give `nh` rows and `nw` columns of tiles. Nobody wants to train again, so the grid of positions is **stretched** to the new size.

Both grids cover the same photo. Think of every position as standing at the **centre** of its tile. The centre of new row `i` (counted from 0), measured in old rows, is

$$u = \left(i + \frac{1}{2}\right) \cdot \frac{gh}{nh} - \frac{1}{2}$$

If `u` is below 0 it becomes 0, and if it is above `gh - 1` it becomes `gh - 1`. For new column `j` the place `v` is found in the same way from `gw` and `nw`.

The new position is the **bilinear** mix of the four old positions around `(u, v)`. Let $a$ be `u` rounded down and $f = u - a$, and let $b$ be `v` rounded down and $g = v - b$. Then

$$new = (1-f)(1-g) \cdot P_{a,b} + (1-f) \, g \cdot P_{a,b+1} + f (1-g) \cdot P_{a+1,b} + f g \cdot P_{a+1,b+1}$$

An old row or column outside the grid is never needed: its share is then 0. Each of the `D` numbers is mixed on its own. The same rule holds when a side gets smaller: only these four neighbours count, with no extra smoothing.

**Write `stretch_positions(table, old, new)`.** `table` has shape `(1 + gh * gw, D)`: row 0 is the class token, then come the tiles row by row, each row from left to right. `old` is the pair `(gh, gw)` and `new` is the pair `(nh, nw)`. Return the new table with shape `(1 + nh * nw, D)` in the same order, with row 0 unchanged.
