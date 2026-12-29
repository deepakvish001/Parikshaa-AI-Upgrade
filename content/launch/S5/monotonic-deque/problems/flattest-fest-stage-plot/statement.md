A map is a grid of `n` rows and `m` columns, and each square has a **level** from `0` to `9`. A **plot** is a rectangle of exactly `a` rows and `b` columns; it cannot be turned. Its **spread** is its highest level minus its lowest level.

**Find the plot with the smallest spread. Print the spread and the row and column of its top-left square.** On a tie, take the smallest row, then the smallest column. Rows and columns count from 1.

Write the function `flattestPlot(h, a, b)` (in Python and C: `flattest_plot`) that returns these three numbers. A plot can be very large, so reading every square of every plot is too slow.
