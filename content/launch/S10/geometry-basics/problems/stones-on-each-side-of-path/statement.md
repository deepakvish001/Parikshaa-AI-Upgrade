A large garden has `n` lamp posts at the corners of a convex polygon. They are listed **anticlockwise**.

The gardener is planning `q` straight paths. Path `j` is the **whole endless line** through the points `A = (ax, ay)` and `B = (bx, by)`. Imagine standing at `A` and looking towards `B`.

**For each path, count the lamp posts strictly on your left and the lamp posts strictly on your right.** A post exactly on the line is counted on neither side.

Write the function `countSides(x, y, ax, ay, bx, by)` (in Python and C: `count_sides`). Return `2·q` numbers: left and right for path 1, then left and right for path 2, and so on.
