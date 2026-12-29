`n` junctions form a tree of canals. Junction `1` is the headworks. The canal from junction `i` up to `parent[i]` is `length[i]` metres long.

A **repair order** closes every canal on the route between junctions `a` and `b`. Orders are numbered 1, 2, 3, ... as given. A canal is **closed while at least one open order covers it**. Events come in order:

- `1 a b`: a new repair order for the route from `a` to `b`.
- `2 t`: order number `t` is finished, so it is no longer open.

**After every event, print the total length of closed canals.**

Write the function `closedLength(n, parent, length, events)` (in Python and C: `closed_length`) that returns these totals.
