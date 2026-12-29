For each walk, find the fewest steps from bay `x` to bay `y`.

- Each row has `w` bays in columns `1` to `w`; there are as many rows as needed.
- Bays are numbered like a snake: row 1 holds `1` to `w` left to right, row 2 the next `w` numbers right to left, row 3 left to right again, and so on.
- One step goes to the next column in a row, or to the next row.
- Rows can be changed **only on the side paths**: column `0` on the left and column `w + 1` on the right.
- There are `q` walks.

**Find the smallest number of steps for each.**

Write the function `walkSteps(w, queries)` (in Python and C: `walk_steps`) that returns one number per walk.
