There are `n` villages in the hills and `m` two-way roads. Road `i` joins villages `u[i]` and `v[i]` and has steepness `w[i]`. At the start, village `j` has `a[j]` bundles of firewood stored.

Then `q` events happen, one after another:

- `1 x y`: the people of village `x` store `y` more bundles.
- `2 x y`: a truck of engine power `y` starts at village `x`. It can drive only on roads with steepness at most `y`. It visits **every village it can reach**, including `x`, and takes all their bundles. Those villages are left with `0` bundles.

**For every event of type 2, find how many bundles the truck takes.**

Write the function `collectWood(n, m, q, a, u, v, w, type, x, y)` (in Python and C: `collect_wood`) that returns these answers in order.
