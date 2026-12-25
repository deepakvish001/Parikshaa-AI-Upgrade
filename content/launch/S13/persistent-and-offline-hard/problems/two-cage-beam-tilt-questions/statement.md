Two cages hang from the two ends of one beam in a coal mine. The **tilt** of the beam is the weight in the left cage minus the weight in the right cage. The beam breaks as soon as the tilt is above `k` or below `-k`.

There are `n` crates in a row, and crate `i` weighs `w[i]`. A plan `(l, r, x)` works like this: the tilt is `x` at the start, and the crates `l, l+1, ..., r` are loaded one after another, in this order. Each crate goes into the left cage or into the right cage, as the foreman likes. No crate may be skipped or taken out. After every single crate the tilt must be between `-k` and `k`.

**For each of the `q` plans, find the smallest possible absolute value of the tilt after the last crate.** If the beam breaks whatever the foreman does, the answer is `-1`. The plans do not affect each other.

Write the function `smallestTilt(n, k, w, plans)` (in Python and C: `smallest_tilt`) that returns the answers in order.
