A harbour is at `(0, 0)`, with `n` lighthouses, lighthouse `i` at `(x_i, y_i)`. Lamp `i` lights every point whose distance from `(x_i, y_i)` is at most the distance from `(x_i, y_i)` to the harbour.

There are `q` nights. On one night the lamps `l, l+1, ..., r` are on and all others off. A boat wants a point lit by **every** switched-on lamp; the harbour is always one.

**For each night, find the largest possible distance between the harbour and such a point.**

Write the function `farthestSpots(lamps, nights)` (in Python and C: `farthest_spots`) that returns one distance for each night, in order.
