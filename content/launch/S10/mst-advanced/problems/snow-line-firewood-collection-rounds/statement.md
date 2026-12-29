For each truck trip, find how many bundles it takes from all the villages it can reach.

There are `n` villages and `m` two-way roads. Road `i` joins `u[i]` and `v[i]` and has steepness `w[i]`. At the start, village `j` has `a[j]` bundles of firewood.

Then `q` events happen one after another:

- `1 x y`: village `x` stores `y` more bundles.
- `2 x y`: a truck of engine power `y` starts at village `x`. It drives only on roads with steepness at most `y`, visits **every village it can reach**, including `x`, and takes all their bundles. Those villages are left with `0`.

**For every event of type 2, return how many bundles the truck takes.**

Write the function `collectWood(n, m, q, a, u, v, w, type, x, y)` (in Python and C: `collect_wood`) that returns these answers in order.
