Count the trips on a tree of roads in which the courier's money never becomes negative.

- `n` branches are joined by `n - 1` roads, with exactly one path between any two branches.
- Every road has a money effect `w`. If `w` is positive the courier **receives** `w` rupees on it. If `w` is negative he **pays** `-w` rupees. The effect is the same in both directions.
- A trip starts at branch `a` with exactly `K` rupees and follows the path to a different branch `b`.
- It is **possible** if the money is at least `0` after every road.

Write the function `countTrips(n, K, u, v, w)` (in Python and C: `count_trips`), where road `i` joins `u[i]` and `v[i]` and has money effect `w[i]`. **Return the number of ordered pairs `(a, b)`, with `a ≠ b`, whose trip is possible.**
