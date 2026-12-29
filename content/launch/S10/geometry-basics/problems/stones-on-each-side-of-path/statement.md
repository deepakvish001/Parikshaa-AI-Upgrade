For each of `q` lines, count the corners of a convex polygon on its left and on its right.

The corners are `n` lamp posts, listed **anticlockwise**. Path `j` is the **whole endless line** through `A = (ax, ay)` and `B = (bx, by)`. Left and right are as seen standing at `A` and looking towards `B`.

**For each path, count the posts strictly on the left and strictly on the right.** A post exactly on the line counts on neither side.

Write the function `countSides(x, y, ax, ay, bx, by)` (in Python and C: `count_sides`). Return `2·q` numbers: left and right for path 1, then left and right for path 2, and so on.
