A mine has `n` caves, numbered `1` to `n`, and no tunnels on day `0`. On each day `d` from `1` to `m`, one new tunnel is opened between the caves `u[d]` and `v[d]`. Tunnels can be used in both directions and are never closed.

An inspector gets a trip `(l, r, k)`: she must visit the caves `l, l+1, l+2, ..., r` in exactly this order. To go from one cave to the next one, she walks underground for free if open tunnels join the two caves, directly or through any other caves. If not, she must go up to the surface and down again: this costs one **lift ride**. She may use at most `k` lift rides in the whole trip.

**For each of the `q` trips, find the first day from `0` to `m` on which the trip is possible.** The whole trip is made on one day, after the tunnel of that day is open. If the trip is not possible even on day `m`, the answer is `-1`.

Write the function `firstDays(n, tunnels, trips)` (in Python and C: `first_days`) that returns the answers in order.
