Count the ways to pick three sticks that can form a triangle. There are `n` sticks, and stick `i` has length `len[i]`. You pick **three different sticks** and join them end to end. The triangle counts only if its area is more than zero.

Three lengths make one only if each two of them together are strictly longer than the third. Sticks with the same length are still different sticks, so they are counted separately.

**Count the ways to pick three sticks that make such a triangle.**

Write the function `countTriangles(len)` (in Python and C: `count_triangles`) that returns the count.
