A 90° clockwise turn moves cell `(i, j)` to `(j, n - 1 - i)`. A copy into a new grid costs n^2 extra memory. Two in-place moves do the same job:

1. **Transpose:** swap `a[i][j]` with `a[j][i]`. Row i becomes column i.
2. **Reverse:** reverse each row, or reverse the order of the rows.

| turn | moves |
|---|---|
| 90° clockwise | transpose, then reverse each row |
| 90° anticlockwise | transpose, then reverse the row order |
| 180° | reverse each row, then reverse the row order |

Check clockwise on one cell. The transpose sends `(i, j)` to `(j, i)`. Reversing that row sends column `i` to `n - 1 - i`, so the cell ends at `(j, n - 1 - i)`. For anticlockwise, the second move flips the row number instead: `(j, i)` goes to `(n - 1 - j, i)`.

In the transpose, start the inner loop at `j = i + 1`. Over every column, each pair swaps twice and nothing changes.

Kavya edits a tiny photo on her phone: 3 × 3 pixels, numbered 1 to 9. **Worked example 2** turns it every way. Clockwise gives the rows `7 4 1`, `8 5 2`, `9 6 3`. Anticlockwise gives `3 6 9`, `2 5 8`, `1 4 7`. The program also checks two facts: 4 clockwise turns give the photo back, and 2 clockwise turns equal 1 half turn.

These moves work in place only for a **square** grid. An n × m grid with n ≠ m turns into an m × n grid, so it needs a new array: `b[j][n - 1 - i] = a[i][j]`.

> **Note:** If you forget which reverse to use, follow the corner 1. A clockwise turn takes the top-left corner to the top-right.
