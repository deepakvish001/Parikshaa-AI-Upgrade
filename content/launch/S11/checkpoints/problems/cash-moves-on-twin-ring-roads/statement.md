A treasury has counters on two ring roads, an inner and an outer one. Both rings have `n` stops, so there are `2n` counters.

Column `i` is described by five numbers `p s w g h`:

- `p` is the balance of the inner counter and `s` of the outer counter. A positive balance is **spare** cash; a negative balance `−x` means the counter **needs** `x`.
- `w` is the most cash the road between these two counters can carry.
- `g` and `h` are the limits of the inner and outer ring road from stop `i` to stop `i + 1` (stop `n` connects back to stop `1`).

Each road limit is the total cash that may move on it, in either direction. Cash may pass through any counter. A counter gets at most what it needs, and gives at most what it has spare.

There are `q` changes. Each one replaces all five numbers of one column and stays for later changes. **After every change, find the largest total need that can be met.**

Write the function `bestDeliveries(columns, changes)` (in Python and C: `best_deliveries`) that returns one value per change.
