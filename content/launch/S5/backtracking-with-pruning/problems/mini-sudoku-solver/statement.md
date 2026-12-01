The Class 6 maths club makes a puzzle wall for the school fest: small sudokus of size `6 × 6`. Each puzzle has 6 rows and 6 columns, and it is cut into 6 **boxes** of 2 rows by 3 columns:

```text
box 0 | box 1      rows 0-1
box 2 | box 3      rows 2-3
box 4 | box 5      rows 4-5
```

Some cells hold a digit from 1 to 6 and the rest are empty (`.`). Fill every empty cell with a digit from 1 to 6 so that **every row, every column and every box holds each of the digits 1 to 6 exactly once**. Every puzzle in the input has **exactly one** solution. **For each puzzle, print the solved grid.**

Write a recursive function `fillGrid(left)` (in Python and C: `fill_grid`):

- `left` is the number of empty cells still to fill;
- it fills them and returns `true` if it can complete the grid, leaving the grid solved; otherwise it returns `false` and leaves the grid as it found it.

Keep three "used" tables, for rows, columns and boxes, so that a digit can be checked in `O(1)`. At each call, fill the empty cell that has the **fewest allowed digits**. The recursion is at most 37 calls deep.
