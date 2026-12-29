Count open switches between a point and the substation.

- `n` points form a tree with the substation as point `1`. Every other point `v` has a line to its parent `p[v]`, which has a smaller number.
- Every line has a switch. At the start all are **closed**.

There are `q` messages:

- `1 v`: the switch between `v` and its parent flips (closed becomes open, open becomes closed).
- `2 v`: how many switches are **open** on the path from the substation to `v`?

**Answer every message of type 2.** Write the function `openSwitches(n, parent, ops)` (in Python and C: `open_switches`).
