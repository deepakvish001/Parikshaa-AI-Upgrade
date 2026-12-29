**Count the safe runs `(l, r)`.** A mine has `n` caves and `m` two-way tunnels. Tunnel `i` joins `a[i]` and `b[i]`; two tunnels may join the same caves.

A run closes tunnels `l, l+1, ..., r`, with `1 ≤ l ≤ r ≤ m`; all others stay open. Then caves in one **group** are those connected through open tunnels. A cave with no open tunnel is its own group. A run is **safe** if there are at most `k` groups while it is closed.

If there are more than `k` groups even with all tunnels open, the answer is `0`.

Write `countRuns(n, k, tunnels)` (in Python and C: `count_runs`) that returns this number.
