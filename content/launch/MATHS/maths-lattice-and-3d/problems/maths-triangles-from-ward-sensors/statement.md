A hospital has `n` sensors on a floor plan. Sensor `i` is at the integer point `(x_i, y_i)`. **Several sensors may be at the same point.**

Three different sensors make a **triangle** if their three points do not lie on one straight line, so the triangle has positive area. Three points where two are equal always lie on one line.

**Count the ways to choose 3 of the `n` sensors so that they make a triangle.** Two choices are different if they use different sensor numbers, even at the same points.

Write the function `countTriangles(points)` (in Python and C: `count_triangles`).
