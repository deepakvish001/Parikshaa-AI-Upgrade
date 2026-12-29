Count the diagonals of a convex polygon that leave enough area on both sides.

The polygon is a field with `n` corner stones, given in order around it. No three stones lie on one straight line.

A bund (a low mud wall) is a straight line from one stone to another stone that is **not its neighbour**. It cuts the field into two parts. A bund is fair only if **each part has twice its area at least `m`**.

A bund between stones A and B is the same as a bund between B and A. **Return the number of fair bunds.**

Write the function `countBunds(m, x, y)` (in Python and C: `count_bunds`). Stone `i` is at `(x[i], y[i])`.
