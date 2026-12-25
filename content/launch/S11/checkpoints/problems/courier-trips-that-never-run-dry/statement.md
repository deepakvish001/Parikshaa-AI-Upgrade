A bank has `n` branches joined by `n - 1` roads, so there is exactly one path between any two branches. A cash courier knows the money effect `w` of every road. If `w` is positive, he **receives** `w` rupees when he travels that road. If `w` is negative, he must **pay** `-w` rupees. The effect is the same in both directions.

A **trip** starts at a branch `a` with exactly `K` rupees in hand and follows the path to a different branch `b`. The trip is **possible** if the money in hand never becomes negative: it must be at least `0` after every road.

**Count the ordered pairs `(a, b)`, with `a ≠ b`, whose trip is possible.**

Write the function `countTrips(n, K, u, v, w)` (in Python and C: `count_trips`), where road `i` joins `u[i]` and `v[i]` and has money effect `w[i]`.
