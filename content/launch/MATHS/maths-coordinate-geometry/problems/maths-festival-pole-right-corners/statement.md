There are `n` poles at different points; pole `i` is at `(x_i, y_i)`. **Count all right-angled triangles made by three poles, and find the pole that is the corner of the most of them, with that number.**

- A triangle is **right-angled** if two of its sides meet at exactly 90 degrees. The pole where they meet is its **corner**.
- Three poles on one straight line make no triangle.
- If several poles are equally good, take the smallest pole number. Poles are numbered from 1 in input order.

Write the function `rightCorners(n, x, y)` (in Python and C: `right_corners`) that returns the total, the pole and its number of triangles.
