In the craft class, Sir puts `n` sticks on the table. Stick `i` has length `len[i]`. A student picks **three different sticks** and joins them end to end as a triangle. The triangle counts only if its area is more than zero.

**Count the ways to pick three sticks that make such a triangle.** Three lengths make one only if each two of them together are strictly longer than the third. Sticks with the same length are still different sticks, so they are counted separately.

Write the function `countTriangles(len)` (in Python and C: `count_triangles`) that returns the count.
