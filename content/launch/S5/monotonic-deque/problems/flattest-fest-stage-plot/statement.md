St. Xavier's School in Jaipur is planning its annual fest on the back ground. The PT teacher, Mr. Shekhawat, has a survey map of the ground: a grid of `n` rows and `m` columns of square metres. Each square has a **level** from `0` to `9`: how high the earth is there.

The stage needs a rectangular **plot** of exactly `a` rows and `b` columns of squares. The stage cannot be turned: `a` always runs along the rows (north to south) and `b` along the columns (east to west). The flatter the plot, the less work for the ground staff. The **spread** of a plot is its highest level minus its lowest level.

**Find the plot with the smallest spread. Print the spread and the row and column of its top-left square.** If several plots share the smallest spread, take the one with the smallest row, and among those the smallest column. Rows and columns count from 1.

Write the function `flattestPlot(h, a, b)` (in Python and C: `flattest_plot`) that returns these three numbers. A plot can be very large, so reading every square of every plot is too slow.
