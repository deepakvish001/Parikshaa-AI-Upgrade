A town has `n` transformers along one road, and transformer `i` carries a load `a[i]`. A new spare transformer starts with load `0`.

You get `q` events, in order:

- `1 i y`: the load of transformer `i` becomes `y`.
- `2 l r x k`: a van leaves with `k` spares and drives from transformer `l` to transformer `r`. Each time it reaches a transformer whose load is **strictly greater than `x`** and it still has a spare, it swaps it, and the load of that place becomes `0`.

The swaps stay for all later events. **For every trip, print how many transformers were swapped and the total load they carried before the swap.**

Write the function `vanVisits(load, events)` (in Python and C: `van_visits`) that returns one pair (count, total) for each trip.
