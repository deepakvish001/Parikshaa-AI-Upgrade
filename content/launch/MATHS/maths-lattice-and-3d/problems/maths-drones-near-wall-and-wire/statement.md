There are `n` drones at points `(x, y, z)`. A straight **wire**, endless both ways, passes through `(px, py, pz)` in the direction `(ux, uy, uz)`. All **walls** are flat planes with the same facing `(a, b, c)`: a wall is the set of points with `a*x + b*y + c*z = d` for some number `d`.

**For each of `q` questions, count the drones whose distance to the wall (or wire) is at most `r`.**

- A question `1 d r` asks about the wall with number `d`; `2 r` asks about the wire.
- Distance is the usual shortest (perpendicular) distance.
- A drone at distance exactly `r` is counted.

Write the function `countNear(drones, normal, wire, queries)` (in Python and C: `count_near`) that returns one count per question.
