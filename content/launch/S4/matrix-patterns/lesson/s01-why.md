A grid, or matrix, is a table of numbers with n rows and m columns. In S2 you printed one in a spiral and turned a square one clockwise. Now we go further. Interviews love these questions, because they test careful index work:

- Walk a grid in a spiral, clockwise or anticlockwise, for any shape.
- Turn a picture by 90° either way, or by 180°, with no second grid.
- Find a number in a grid whose rows and columns are both sorted.
- Clear every row and column that holds a 0, with O(1) extra memory.
- Walk the diagonals, or test if two cells share one.

Each task has a small **pattern**. Learn it once, and the code is the same few lines every time:

| task | pattern | cost |
|---|---|---|
| spiral | 4 boundaries: `top`, `bottom`, `left`, `right` | O(nm) |
| turn by 90° | transpose, then reverse | O(n^2), O(1) extra |
| sorted search | start at the top-right corner | O(n + m) |
| clear rows and columns | row 0 and column 0 hold the flags | O(nm), O(1) extra |
| diagonals | `i + j` or `i - j` stays the same | O(nm) |

> **Note:** Most bugs here are off by one. Before you run, test every loop on a 1 × 1 grid, a single row and a single column.
