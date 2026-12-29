For each lamp, find the first whole minute at which the moving cloud covers it.

- The cloud is a **convex polygon** with `n` corners, given counter-clockwise. Three corners in a row may lie on one line.
- Each minute every point of it moves by `(vx, vy)`, without turning or stretching.
- There are `q` lamps. A lamp is **wet at minute t** if after `t` minutes of movement it is inside the cloud or on its edge.
- Only **whole** minutes `t = 0, 1, 2, ...` count.

**For each lamp find the first whole minute at which it is wet, or `-1` if none.**

Write the function `firstWet(cloud, vx, vy, lamps)` (in Python and C: `first_wet`) that returns the `q` answers in order.
