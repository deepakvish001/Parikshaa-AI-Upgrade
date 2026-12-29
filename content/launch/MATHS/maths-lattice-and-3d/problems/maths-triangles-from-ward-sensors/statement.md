There are `n` sensors, sensor `i` at the integer point `(x_i, y_i)`. **Several sensors may be at the same point.**

**Count the ways to choose 3 of the `n` sensors so that they make a triangle.**

- A triangle needs the three points not on one straight line, so its area is positive. Three points where two are equal always lie on one line.
- Two choices are different if they use different sensor numbers, even at the same points.

Write the function `countTriangles(points)` (in Python and C: `count_triangles`).
