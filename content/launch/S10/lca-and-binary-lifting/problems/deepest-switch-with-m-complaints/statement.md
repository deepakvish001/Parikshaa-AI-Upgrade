For each day, find the deepest point of a tree that covers at least `m` of the complaint points.

There are `n` switch points. Point `1` is the root, and every other point `i` is fed by point `parent[i]`. A point covers itself and everything fed through it.

A day has complaints from `k` different points. **Among the points that cover at least `m` of these complaint points, find the deepest**, that is, the farthest from point `1` in number of lines. If several are equally deep, take the smallest number.

Answer each day's list on its own. Write the function `deepestSwitch(n, parent, days)` (in Python and C: `deepest_switch`) that returns one point per day.
