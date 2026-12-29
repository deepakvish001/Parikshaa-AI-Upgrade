Walk an outward spiral from a start tile, and list every tile of the ground in the order it is first reached. The ground has `r` rows and `c` columns. Kabir starts at the tile in row `sr`, column `sc`.

He faces right (towards larger columns) and walks in widening turns: 1 step right, 1 step down, 2 steps left, 2 steps up, 3 steps right, 3 steps down, and so on. After every two sides, the side grows by 1 step.

The walk may leave the ground and come back. Steps outside still count as steps, but there are no tiles to check there.

**List all `r · c` tiles in the order Kabir first stands on them.** The start tile is the first one.

Write the function `searchOrder(r, c, sr, sc)` (in Python and C: `search_order`) that returns the tiles as pairs of row and column.
