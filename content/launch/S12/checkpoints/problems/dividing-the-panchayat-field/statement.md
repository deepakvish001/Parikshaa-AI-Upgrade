**Count the straight walls that split a convex polygon field into two pieces whose areas differ by at most `D`.**

- The field has `n` corner stones. Stone `i` is at the point `(x[i], y[i])`.
- The stones are listed anticlockwise. No three stones are on one line.
- A wall goes from one stone to another stone that is **not its neighbour**.
- The wall from stone `a` to stone `b` is the same as the wall from `b` to `a`.

Write the function `countCuts(x, y, D)` (in Python and C: `count_cuts`) that returns this count.
