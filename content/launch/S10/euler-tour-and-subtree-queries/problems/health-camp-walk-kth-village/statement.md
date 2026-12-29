Find the `k`-th village in a walk over open roads.

`n` villages form a tree with village `1` at the top; every other village `v` has one road up to `parent[v]`. All roads start open.

The walk starts at village `1`. At a village the team holds a camp, then goes down its open roads one by one, **smaller village number first**, finishing everything behind one road before the next. The villages in camp order form **today's walk**. A village behind a closed road is not in it.

There are `q` events:

- `1 v`: the road from `v` to `parent[v]` changes: open closes, closed opens.
- `2 k`: **which village is the `k`-th in today's walk?** Answer `-1` if the walk has fewer than `k` villages.

Write the function `campStops(n, parent, events)` (in Python and C: `camp_stops`) that returns one answer for every event of type 2.
