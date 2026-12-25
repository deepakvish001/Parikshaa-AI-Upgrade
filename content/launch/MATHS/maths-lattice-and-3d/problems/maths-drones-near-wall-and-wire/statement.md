On a film set, `n` small drones hang still in the air. Drone `i` is at the point `(x, y, z)`. A long straight **wire** passes through the point `(px, py, pz)` and runs in the direction `(ux, uy, uz)`. It does not end on either side. All the **walls** the crew can put up are flat planes with the same facing `(a, b, c)`: a wall is the set of points with `a*x + b*y + c*z = d` for some number `d`.

The distance from a point to a wall or to the wire is the usual shortest (perpendicular) distance.

You get `q` questions. A question `1 d r` asks about the wall with number `d`. A question `2 r` asks about the wire. **For every question, count the drones whose distance to that wall (or to the wire) is at most `r`.** A drone at distance exactly `r` is counted.

Write the function `countNear(drones, normal, wire, queries)` (in Python and C: `count_near`) that returns one count per question.
