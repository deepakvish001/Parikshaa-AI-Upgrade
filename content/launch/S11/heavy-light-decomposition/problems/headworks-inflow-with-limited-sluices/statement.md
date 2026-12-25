In a delta, water flows **towards the headworks**. There are `n` junctions joined as a tree, junction `1` is the headworks, and every other junction `v` sends its water to junction `parent[v]`.

Junction `v` has a spring that gives `spring[v]` litres each hour and a sluice that passes at most `cap[v]` litres each hour. So its **outflow** is the smaller of `cap[v]` and `spring[v]` plus the outflows of all junctions that send water to `v`. The rest spills into the fields.

Process the queries in order:

- `1 v x`: the spring of `v` now gives `x` litres.
- `2 v x`: the sluice of `v` now passes at most `x` litres.
- `3 v`: **print the current outflow of junction `v`.**

Write the function `sluiceOutflow(n, parent, spring, cap, queries)` (in Python and C: `sluice_outflow`) that returns the answers of the type 3 queries in order.
