A test trolley rides on the power lines of a board. The `n` poles form a tree with pole `1` at the substation, and every other pole `i` has one line to pole `parent[i]`.

Riding the whole line above pole `i`, in either direction, changes the trolley's battery by `change[i]` units. A live line charges it (`change[i] > 0`) and a dead line drains it (`change[i] < 0`). The battery has no upper limit, but **it may never fall below 0** during a ride.

For each trip from pole `u` to pole `v` along the only route, **find the smallest charge the trolley must have at `u`** to finish the trip.

Write the function `startCharge(n, parent, change, trips)` (in Python and C: `start_charge`) that returns one number for every trip.
