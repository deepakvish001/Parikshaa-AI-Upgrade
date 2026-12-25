A farm is a grid of `n` rows and `m` columns of plots. Each plot has a height. The **old pond** runs along the whole top side and the whole left side of the farm. The **new pond** runs along the whole bottom side and the whole right side.

Rain water on a plot can move to a plot that shares a side with it, if that plot is **not higher** (lower or equal). It can move again and again. From a plot on a side of the farm, it can drop into the pond on that side.

**Count the plots whose rain water can reach the old pond and can also reach the new pond.** The two routes may be different.

Write the function `bothPonds(n, m, h)` (in Python and C: `both_ponds`). `h` lists the heights row by row, so the plot in row `r`, column `c` (from 0) is `h[r*m + c]`.
