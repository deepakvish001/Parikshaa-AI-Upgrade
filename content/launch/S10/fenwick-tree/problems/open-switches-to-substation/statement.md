A town gets power from the substation, which is point `1`. There are `n` points in all, and every other point `v` is joined by one line to its parent point `p[v]`, which has a smaller number. So the lines form a tree. Every line has a switch. At the start all switches are **closed**.

There are `q` messages:
- `1 v`: a lineman flips the switch on the line between `v` and its parent (closed becomes open, open becomes closed).
- `2 v`: how many switches are **open** on the path from the substation to point `v`?

**Answer every message of type 2.** Write the function `openSwitches(n, parent, ops)` (in Python and C: `open_switches`).
