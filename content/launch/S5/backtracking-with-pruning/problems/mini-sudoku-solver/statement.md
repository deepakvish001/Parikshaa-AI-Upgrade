Fill the empty cells of a `6 × 6` sudoku.

The grid has 6 rows and 6 columns, cut into 6 **boxes** of 2 rows by 3 columns:

```text
box 0 | box 1      rows 0-1
box 2 | box 3      rows 2-3
box 4 | box 5      rows 4-5
```

Cells hold a digit from 1 to 6 or are empty (`.`). Fill them so that **every row, column and box holds each of the digits 1 to 6 exactly once**. Every puzzle has **exactly one** solution.

**For each puzzle, print the solved grid.**

Write a recursive function `fillGrid(left)` (in Python and C: `fill_grid`):

- `left` is the number of empty cells still to fill;
- it returns `true` if it can complete the grid, leaving it solved; otherwise `false`, leaving the grid as found.

Keep "used" tables for rows, columns and boxes to check a digit in `O(1)`. At each call fill the empty cell with the **fewest allowed digits**. Recursion is at most 37 deep.
