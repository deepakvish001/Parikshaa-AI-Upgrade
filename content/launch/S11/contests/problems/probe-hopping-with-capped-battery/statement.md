`n` satellites form a tree of `n - 1` links. Docking at satellite `i` changes a probe's battery by `a_i` units (positive charges, negative drains).

`ops` operations come in order:

- `1 x v`: from now on `a_x = v`.
- `2 u v c s`: a new probe with capacity `c` and `s` units in it flies from `u` to `v` along the only route. It docks at every satellite of the route, **including `u` and `v`**, in order. At each, `a_i` is added; charge above `c` is lost; if the charge becomes **less than 0**, the probe dies there. A charge of exactly `0` is fine.

**For every operation of type 2, print the charge after docking at `v`. If the probe dies, print `-x` instead, where `x` is the satellite where it dies.**

Write the function `fly_probes(n, a, links, ops)` that returns these numbers in order.
