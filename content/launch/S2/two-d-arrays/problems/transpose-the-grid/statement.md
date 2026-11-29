It is board exam week at Shri Ram Vidyalaya. Mr. Dsouza makes the seating chart of the exam hall. The hall has `n` rows of benches, and each row has `m` seats. In each seat he writes the **roll number** of the student who sits there. An empty seat gets a `0`.

The invigilator, Mrs. Bhatt, does not walk along the rows. She walks **down the columns**, from the front bench to the back bench, checking admit cards. So she wants a new chart where **each line is one column** of the old chart.

**Print the chart turned this way: line `c` is column `c` of the old chart, from the front row to the back row.** If the old chart has `n` rows and `m` columns, the new one has `m` rows and `n` columns.

Write the function `transpose(g)`. It gets the chart `g` and returns the new grid. The program around it reads the input and prints the grid your function returns, one row per line, numbers separated by single spaces.

The hall need not be square. A `0` stays a `0` and keeps its place in its column.
