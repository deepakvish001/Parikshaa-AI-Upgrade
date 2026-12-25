An old town of bell casters has `n` workshops joined by `n - 1` lanes, so there is exactly one path between any two workshops. An apprentice carries charcoal for the furnaces. Walking a lane changes the charcoal in the basket by `c` units: a positive `c` means a kind neighbour adds some on the way, a negative `c` means some is used up. The change is the same in both directions.

The apprentice starts at workshop `u` with `h` units and walks the path to a different workshop `v`. The trip is **good** if the charcoal never goes below `0` after any lane of the walk.

**Count the good trips over all ordered pairs `(u, v)` with `u ≠ v`.** The trip from `u` to `v` and the trip from `v` to `u` are different trips, and one can be good while the other is not.

Write the function `goodTrips(n, h, lanes)` (in Python and C: `good_trips`) that returns the count.
