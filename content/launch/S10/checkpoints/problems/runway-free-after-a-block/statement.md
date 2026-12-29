Answer when a block of flights finishes on a runway, with updates.

- `n` flights land in fixed order. Flight `i` arrives at minute `a_i` and needs the runway for `p_i` minutes.
- A flight starts once it has arrived **and** the previous one has finished. Arrivals are not sorted.
- There are `q` operations:
  - `1 i a p`: flight `i` now arrives at `a` and needs `p` minutes (stays changed).
  - `2 l r s`: only flights `l` to `r` land, in order, and the runway is busy until minute `s`. **When does flight `r` finish?** Nothing changes.

Write the function `runwayFree(a, p, ops)` (in Python and C: `runway_free`) that returns the answers of type 2 operations in order.
