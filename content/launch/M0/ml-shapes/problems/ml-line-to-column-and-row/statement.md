A teacher has the marks of `n` children in one line: `[64, 71, 58]`. In NumPy this array has shape `(3,)`.

Read `(3,)` slowly. There is only **one** number in it, so the array has only **one axis** (one direction to count in). It is neither a row nor a column of a table, because a table needs two axes. The comma is just how Python writes a tuple with one item.

The notice board needs a real table with two axes. The same marks can be placed in two ways:

- a **column**: `n` rows with 1 mark each, shape `(n, 1)`
- a **row**: 1 row with `n` marks, shape `(1, n)`

The marks and their order do not change. Only the way of counting them does.

**Write `column_and_row(marks)`.** `marks` is a 1-D array of whole numbers with shape `(n,)`. Return two arrays: first the column of shape `(n, 1)`, then the row of shape `(1, n)`. Both hold the same marks in the same order. `marks` itself must stay as it is.

The program around your function reads the cases and prints the shape and the marks of both arrays.
