A village fair has `n` poles. Pole `i` stands at the point `(x_i, y_i)`, and no two poles share a point. The decorators tie a rope triangle around three poles. A triangle is **right-angled** if two of its sides meet at exactly 90 degrees. That pole is its **corner**. Three poles on one straight line make no triangle.

**Count all right-angled triangles. Also find the pole that is the corner of the most of them, and that number.** If several poles are equally good, take the smallest pole number. Poles are numbered from 1 in input order.

Write the function `rightCorners(n, x, y)` (in Python and C: `right_corners`) that returns the total, the pole and its number of triangles.
