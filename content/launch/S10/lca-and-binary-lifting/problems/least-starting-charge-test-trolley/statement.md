For each trip, find the smallest charge the trolley must have at `u` to reach `v`.

The `n` poles form a tree with pole `1` at the substation, and every other pole `i` has one line to pole `parent[i]`.

Riding the line above pole `i`, in either direction, changes the battery by `change[i]` units: it charges if `change[i] > 0` and drains if `change[i] < 0`. The battery has no upper limit, but **it may never fall below 0** during a ride.

The trip goes from `u` to `v` along the only route. **Return that smallest charge.**

Write the function `startCharge(n, parent, change, trips)` (in Python and C: `start_charge`) that returns one number for every trip.
