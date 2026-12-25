A hill region has `n` villages. Village `1` has the hospital, and every other village `v` has one road up to `parent[v]`, so the roads form a tree. All roads start open.

Each day a health team walks from village `1`. At a village it first holds a camp there, then goes down its open roads one by one, **smaller village number first**, finishing everything behind one road before taking the next. The villages in the order of their camps form **today's walk**. A village behind a closed road is not in the walk.

There are `q` events:

- `1 v`: the road from `v` up to `parent[v]` changes: an open road closes, a closed road opens.
- `2 k`: **which village is the `k`-th in today's walk?** Answer `-1` if the walk has fewer than `k` villages.

Write the function `campStops(n, parent, events)` (in Python and C: `camp_stops`) that returns one answer for every event of type 2.
