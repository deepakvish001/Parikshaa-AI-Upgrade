Two brothers want to divide their father's field. The field is a convex polygon with `n` corner stones, given in the order you meet them when you walk around it. No three stones lie on one straight line.

They will build a straight bund (a low mud wall) from one stone to another stone that is **not its neighbour**. The bund cuts the field into two parts. The deal is fair only if **each part has twice its area at least `m`**.

**Count the bunds that make a fair deal.** A bund between stones A and B is the same as a bund between B and A.

Write the function `countBunds(m, x, y)` (in Python and C: `count_bunds`) that returns the count. Stone `i` is at `(x[i], y[i])`.
