Turn a 1-D array of marks into a column table and a row table.

An array of shape `(3,)`, such as `[64, 71, 58]`, has only **one axis** (one direction to count in). It is neither a row nor a column, because a table needs two axes. `(3,)` is how Python writes a tuple with one item.

- A **column** is `n` rows with 1 mark each, shape `(n, 1)`.
- A **row** is 1 row with `n` marks, shape `(1, n)`.

**Write `column_and_row(marks)`.** `marks` is a 1-D array of whole numbers with shape `(n,)`.

**Return two arrays: first the column of shape `(n, 1)`, then the row of shape `(1, n)`.** Both hold the same marks in the same order. `marks` itself must stay as it is.

The surrounding program reads the cases and prints the shape and the marks of both arrays.
