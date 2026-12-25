You carry a flask of chai across the college fest ground, a grid with `r` rows and `c` columns. You start in the top-left cell and must reach the bottom-right cell. Each step goes one cell **right or down**.

The chai starts with heat `s`. Every cell you enter, the first and the last one too, changes the heat by its number `d`: a warm stall adds heat, a windy spot takes some away. The heat can never go above `h`: anything extra is lost. If the heat becomes `0` or less, the chai is spoilt and the walk has failed.

You have one lid. **At most once**, you may shut it for one cell, and then that cell changes nothing.

**Find the largest heat the chai can have after the last cell.** If every walk fails, the answer is `-1`.

Write the function `bestHeat(grid, s, h)` (in Python and C: `best_heat`) that returns it.
