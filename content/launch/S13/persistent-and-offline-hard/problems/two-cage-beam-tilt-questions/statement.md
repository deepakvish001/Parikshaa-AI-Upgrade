**For each of `q` plans `(l, r, x)`, find the smallest possible absolute tilt after the last crate, or `-1`.** The tilt of a beam is left cage weight minus right cage weight. The beam breaks if the tilt goes above `k` or below `-k`.

`n` crates stand in a row, crate `i` weighs `w[i]`. A plan starts with tilt `x` and loads crates `l, l+1, ..., r` in this order. Each goes into the left or right cage, as you choose; none is skipped or removed. After every crate the tilt must be between `-k` and `k`.

If the beam breaks whatever you do, the answer is `-1`. Plans are independent.

Write `smallestTilt(n, k, w, plans)` (in Python and C: `smallest_tilt`) that returns the answers in order.
