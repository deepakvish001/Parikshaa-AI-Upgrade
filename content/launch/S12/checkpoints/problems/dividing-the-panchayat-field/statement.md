The panchayat of a village must share one field between two families. The field is a **convex polygon** with `n` corner stones. Stone `i` is at the point `(x[i], y[i])`, and the stones are listed in order going anticlockwise. No three stones are on one line.

The panchayat will build one straight boundary wall from one stone to another stone that is **not its neighbour**. The wall cuts the field into two pieces. The families accept a wall only if the areas of the two pieces differ by **at most `D`**.

**Count the walls the families accept.** The wall from stone `a` to stone `b` is the same as the wall from `b` to `a`.

Write the function `countCuts(x, y, D)` (in Python and C: `count_cuts`) that returns this count.
