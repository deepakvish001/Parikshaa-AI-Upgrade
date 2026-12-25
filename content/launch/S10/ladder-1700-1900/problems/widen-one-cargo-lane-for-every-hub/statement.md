`n` airports are joined by `n − 1` cargo lanes so that there is exactly one route between any two. Airport `v` has `a[v]` crates waiting. Lane `i` joins `u` and `v` and can carry at most `c` crates in the night.

One airport is chosen as the **hub**. All cargo moves towards the hub. An airport collects its own crates and the crates that reach it from airports farther from the hub, and sends on as many as the next lane can carry. The rest stay behind. The hub's total is its own crates plus all crates that reach it.

Before the night starts, the ground crew may **widen one lane** (or none): that lane then carries any number of crates.

**For every airport taken as the hub, find the largest total it can get.** Each hub is a separate night, with its own choice of the lane.

Write the function `bestArrivals(a, lanes)` (in Python and C: `best_arrivals`) that returns `n` numbers, for the hubs `1` to `n`.
