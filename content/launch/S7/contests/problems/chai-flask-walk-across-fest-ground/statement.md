Walk a grid from the top-left to the bottom-right cell and find the largest heat the chai can have at the end.

- The grid has `r` rows and `c` columns. Each step goes one cell **right or down**.
- The chai starts with heat `s`. Every cell you enter, first and last too, changes the heat by its number `d`.
- The heat can never go above `h`; anything extra is lost.
- If the heat becomes `0` or less, the walk has failed.
- **At most once**, you may shut the lid for one cell, and that cell changes nothing.

**Return the largest heat after the last cell. If every walk fails, the answer is `-1`.**

Write the function `bestHeat(grid, s, h)` (in Python and C: `best_heat`) that returns it.
