**For every airport `v`, find the smallest total cost of a trip from airport `1` that ends at `v`.** The cost of airport `1` is `0`. If `v` cannot be reached, its answer is `-1`.

- There are `n` airports and `m` **one-way** flights. Flight `u v p` goes from `u` to `v` for `p` rupees.
- You change planes at every airport in the middle of a trip. Changing at airport `i` costs a **layover fee** `f[i]`.
- You pay no fee at the airport where you start, and none where the trip ends.

Write `cheapestFares(n, fee, flights)` (in Python and C: `cheapest_fares`) that returns the `n` answers.
