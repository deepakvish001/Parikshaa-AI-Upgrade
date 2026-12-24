Every year pilgrims travel from island `a` to the temple on island `b`. They always take a route with the **fewest rides**, but not all of them take the same one.

There are `n` islands and `m` two-way ferries, numbered `1` to `m` in the order of the input. The village will paint every ferry that is used by **at least one** route with the fewest rides from `a` to `b`.

**Find the numbers of the ferries to paint**, in increasing order. If island `b` cannot be reached, or `a` equals `b`, no ferry is painted.

Write the function `ferriesToPaint(n, u, v, a, b)` (in Python and C: `ferries_to_paint`). Ferry number `i + 1` joins `u[i]` and `v[i]`.
