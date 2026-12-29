All `n` students must stand in a full rectangle: every row has the same number of students and nobody is left out. There can be at most `maxRows` rows, and at most `maxCols` students in one row. **Count the shapes that fit.**

- A shape is a pair (rows, students per row). `3` rows of `10` and `10` rows of `3` are different shapes.
- A number `d` is a **divisor** of `n` if `n` divided by `d` leaves no remainder.
- If no shape fits, the count is `0`.

Write the function `countShapes(n, maxRows, maxCols)` (in Python and C: `count_shapes`) that returns the count.
