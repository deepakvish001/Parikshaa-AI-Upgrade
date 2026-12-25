A saffron field in Pampore is a grid of `r` rows and `c` columns of plots. Rows are numbered from `0` at the top, columns from `0` on the left. The owner wants one visitor lane. The lane is a **closed loop**: it goes from plot to plot over shared sides, visits no plot twice, and comes back to its first plot. So it has at least 4 plots.

A drone will take a picture of the field from above. The picture must look the same when it is turned upside down (by half a turn). This turn moves plot `(i, j)` to the place of plot `(r - 1 - i, c - 1 - j)`. So whenever the lane has a step between two plots, it must also have the step between the two plots at the turned places.

Each plot has one sign:

- `.` : the lane may use the plot or not.
- `#` : there is a pump on the plot, and the lane must not use it.
- `*` : there is a view point on the plot, and the lane must use it.

The signs do not have to look the same after the turn; only the lane must.

**Count the possible lanes modulo `1000000007`.** Two lanes are different if one has a step that the other does not have. The start and the direction of the walk do not matter.

Write the function `countLanes(r, c, grid)` (in Python and C: `count_lanes`) that returns this number.
