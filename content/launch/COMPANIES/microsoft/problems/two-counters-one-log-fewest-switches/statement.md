Counter one printed string `a` and counter two printed `b`. One screen shows a single string `c`, which holds the letters of `a` in their order and the letters of `b` in their order, and nothing else. **Find the smallest possible number of changes, or `-1` if `c` cannot be made from `a` and `b` this way.**

In one way of splitting `c`, a **change** is a place where two neighbouring letters of `c` come from different counters.

Write `fewestSwitches(a, b, c)` (in Python and C: `fewest_switches`).
