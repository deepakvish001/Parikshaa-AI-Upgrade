**Find the numbers of the ferries used by at least one route with the fewest rides from island `a` to island `b`**, in increasing order. These ferries get painted.

- There are `n` islands and `m` two-way ferries, numbered `1` to `m` in input order.
- Several different routes may have the fewest rides.
- If island `b` cannot be reached, or `a` equals `b`, no ferry is painted.

Write `ferriesToPaint(n, u, v, a, b)` (in Python and C: `ferries_to_paint`). Ferry number `i + 1` joins `u[i]` and `v[i]`.
