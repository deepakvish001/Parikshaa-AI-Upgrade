A harbour is at the point `(0, 0)`. Around it stand `n` lighthouses, lighthouse `i` at the point `(x_i, y_i)`. The keeper has tuned each lamp so that its light **ends exactly at the harbour**: lamp `i` lights every point whose distance from `(x_i, y_i)` is at most the distance from `(x_i, y_i)` to the harbour.

There are `q` nights. On one night, the lamps `l, l+1, ..., r` are switched on and all others are off. A fishing boat wants to wait at a point that is lit by **every** switched-on lamp. The harbour itself is always such a point.

**For each night, find the largest possible distance between the harbour and such a point.**

Write the function `farthestSpots(lamps, nights)` (in Python and C: `farthest_spots`) that returns one distance for each night, in order.
