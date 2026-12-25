The weather radar shows one rain cloud near the airfield. Seen from above, it is a **convex polygon** with `n` corners, given counter-clockwise. The wind pushes it without turning or stretching it: every minute each point of the cloud moves by `(vx, vy)`.

There are `q` ground lamps. A lamp is **wet at minute t** if, after the cloud has moved for `t` minutes from where it is now, the lamp is inside the cloud or on its edge. The radar takes a picture only at **whole** minutes `t = 0, 1, 2, ...`, so a lamp that the cloud crosses completely between two pictures is not seen as wet then.

**For each lamp, find the first whole minute at which it is wet, or `-1` if there is none.**

Write the function `firstWet(cloud, vx, vy, lamps)` (in Python and C: `first_wet`) that returns the `q` answers in order.
