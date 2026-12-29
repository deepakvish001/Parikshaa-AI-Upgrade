You get a seating chart: a grid with `n` rows and `m` columns. Each cell holds the **roll number** of the student in that seat, and an empty seat is `0`. Make a new chart where **each line is one column** of the old chart.

**Print the chart turned this way: line `c` is column `c` of the old chart, from the front row to the back row.** If the old chart has `n` rows and `m` columns, the new one has `m` rows and `n` columns.

Write the function `transpose(g)`. It gets the chart `g` and returns the new grid. The program around it reads the input and prints the grid your function returns, one row per line, numbers separated by single spaces.

The hall need not be square. A `0` stays a `0` and keeps its place in its column.
