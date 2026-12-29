For every distance from joint `s` in a tree, count the joints at that distance.

- There are `n` joints and `n - 1` cable pieces. Every joint can be reached from every other.
- A joint is in **ring `k`** if the route from the substation `s` to it uses exactly `k` cable pieces. `s` itself is in ring `0`.

**For every ring from `0` to the last non-empty ring, return how many joints are in it.**

Write the function `ringSizes(n, s, u, v)` (in Python and C: `ring_sizes`) that returns these counts in order.
