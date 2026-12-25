An underground power network has `n` joints and `n - 1` cable pieces. Every joint can be reached from every other one. The substation is at joint `s`.

A joint is in **ring `k`** if the route from the substation to it uses exactly `k` cable pieces. The substation itself is in ring `0`. The repair team wants to plan its days ring by ring.

**For every ring from `0` to the last non-empty ring, find how many joints are in it.**

Write the function `ringSizes(n, s, u, v)` (in Python and C: `ring_sizes`) that returns these counts in order.
