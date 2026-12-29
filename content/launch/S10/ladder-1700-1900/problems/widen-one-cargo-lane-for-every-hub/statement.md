For every airport taken as the hub, find the largest cargo it can get if one lane may be widened.

`n` airports are joined by `n − 1` lanes, with exactly one route between any two. Airport `v` has `a[v]` crates. Lane `i` joins `u` and `v` and can carry at most `c` crates in the night.

All cargo moves towards the hub. An airport collects its own crates and those reaching it from airports farther from the hub, and sends on as many as the next lane can carry. The rest stay behind. The hub's total is its own crates plus all that reach it.

Before the night, **one lane** (or none) may be widened: it then carries any number of crates.

**Return the largest total for every hub.** Each hub is a separate night, with its own choice of lane.

Write the function `bestArrivals(a, lanes)` (in Python and C: `best_arrivals`) that returns `n` numbers, for the hubs `1` to `n`.
