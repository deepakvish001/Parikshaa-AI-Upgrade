For every village as the exchange, find the smallest total cable cost.

- `n` villages are joined by `n - 1` roads that form a tree. Road `i` joins `u` and `v`, and one cable along it costs `w` rupees.
- The exchange is in one village `r`. Every other village needs its own connection to it along the only path. One cable carries at most `K` connections.
- So a road used by `s` villages needs `s / K` cables, rounded up.
- You may choose **one path that starts at the exchange**, never visiting a village twice. All cables on its roads are free. The path may be empty.

**For every village `r`, find the smallest total cost if the exchange is in `r`.**

Write the function `exchangeCosts(n, K, roads)` (in Python and C: `exchange_costs`) that returns the `n` costs for `r = 1, 2, ..., n`.
drop: `r`
