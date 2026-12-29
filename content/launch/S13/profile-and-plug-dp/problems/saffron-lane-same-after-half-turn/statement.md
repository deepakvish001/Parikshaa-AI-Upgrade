**Count the closed loops that look the same after a half turn, modulo `1000000007`.** A field has `r` rows and `c` columns, numbered from `0` at the top and left.

The lane goes from plot to plot over shared sides, visits no plot twice and returns to the start, so it has at least 4 plots. A half turn moves plot `(i, j)` to plot `(r - 1 - i, c - 1 - j)`: whenever the lane has a step between two plots, it must have the step between the two turned plots.

- `.`: the lane may use the plot.
- `#`: the lane must not use it.
- `*`: the lane must use it.

The signs need not be symmetric. Lanes differ if one has a step the other lacks; start and direction do not matter.

Write `countLanes(r, c, grid)` (in Python and C: `count_lanes`) that returns this number.
