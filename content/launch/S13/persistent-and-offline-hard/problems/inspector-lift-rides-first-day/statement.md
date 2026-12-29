**For each of `q` trips `(l, r, k)`, find the first day from `0` to `m` on which the trip is possible, or `-1`.** A mine has `n` caves and no tunnels on day `0`. On each day `d` from `1` to `m` a two-way tunnel opens between `u[d]` and `v[d]`, never to close.

A trip visits caves `l, l+1, l+2, ..., r` in exactly this order. Moving to the next cave is free if open tunnels connect the two, directly or through other caves. Otherwise it costs one **lift ride**. At most `k` lift rides are allowed in the whole trip.

The trip is made on one day, after that day's tunnel is open.

Write `firstDays(n, tunnels, trips)` (in Python and C: `first_days`) that returns the answers in order.
