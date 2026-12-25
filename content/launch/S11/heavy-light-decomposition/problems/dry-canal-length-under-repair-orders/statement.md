A delta has `n` sluice junctions joined as a tree of canals. Junction `1` is the headworks. The canal from junction `i` up to junction `parent[i]` is `length[i]` metres long.

A **repair order** closes every canal on the route between two junctions `a` and `b`. Orders are numbered 1, 2, 3, ... as they are given. A canal is **closed while at least one order that is still open covers it**. Process the events in order:

- `1 a b`: a new repair order is given for the route from `a` to `b`.
- `2 t`: the work of order number `t` is finished, so that order is no longer open.

**After every event, print the total length of closed canals.**

Write the function `closedLength(n, parent, length, events)` (in Python and C: `closed_length`) that returns these totals.
