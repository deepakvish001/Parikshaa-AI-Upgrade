**Count the good trips over all ordered pairs `(u, v)` with `u ≠ v`** in a tree of workshops.

- `n` workshops are joined by `n - 1` lanes, so there is exactly one path between any two.
- An apprentice starts at workshop `u` with `h` units of charcoal and walks the path to `v`.
- Walking a lane changes the charcoal by `c` units: positive `c` adds, negative `c` uses up. The change is the same in both directions.
- The trip is **good** if the charcoal never goes below `0` after any lane of the walk.

The trip from `u` to `v` and the trip from `v` to `u` are different, and one can be good while the other is not.

Write the function `goodTrips(n, h, lanes)` (in Python and C: `good_trips`) that returns the count.
