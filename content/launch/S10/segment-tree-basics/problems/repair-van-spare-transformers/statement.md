For each van trip, swap out up to `k` overloaded transformers from `l` to `r`, and report them.

There are `n` transformers along a road, and transformer `i` carries a load `a[i]`.

There are `q` events, in order:

- `1 i y`: the load of transformer `i` becomes `y`.
- `2 l r x k`: a van with `k` spares drives from transformer `l` to `r`. At each transformer whose load is **strictly greater than `x`**, while it still has a spare, it swaps it, and the load there becomes `0`.

The swaps stay for all later events. **For every trip, print how many transformers were swapped and the total load they carried before the swap.**

Write the function `vanVisits(load, events)` (in Python and C: `van_visits`) that returns one pair (count, total) for each trip.
