On sports day, all `n` students must stand in a full rectangle: every row has the same number of students and nobody is left out. The ground has space for at most `maxRows` rows, and at most `maxCols` students in one row.

A number `d` is a **divisor** of `n` if `n` divided by `d` leaves no remainder. A shape is a pair (rows, students per row). `3` rows of `10` and `10` rows of `3` are different shapes.

**Count the shapes that fit on the ground.** If no shape fits, the count is `0`.

Write the function `countShapes(n, maxRows, maxCols)` (in Python and C: `count_shapes`) that returns the count.
