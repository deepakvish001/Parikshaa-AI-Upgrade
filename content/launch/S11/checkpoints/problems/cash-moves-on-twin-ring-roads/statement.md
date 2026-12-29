After each of `q` changes, find the largest total need for cash that can be met.

There are two ring roads, inner and outer, each with `n` stops, so `2n` counters. Column `i` is five numbers `p s w g h`:

- `p` is the balance of the inner counter and `s` of the outer one. A positive balance is **spare** cash; a negative balance `−x` means the counter **needs** `x`.
- `w` is the most cash the road between these two counters can carry.
- `g` and `h` limit the inner and outer ring road from stop `i` to stop `i + 1` (stop `n` connects to stop `1`).

A road limit is the total cash that may move on it, in either direction. Cash may pass through any counter. A counter gets at most what it needs, and gives at most its spare cash.

Each change replaces all five numbers of one column and stays for later changes.

Write the function `bestDeliveries(columns, changes)` (in Python and C: `best_deliveries`). **Return one value per change.**
