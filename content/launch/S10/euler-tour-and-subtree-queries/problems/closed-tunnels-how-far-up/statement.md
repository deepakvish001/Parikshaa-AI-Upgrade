Find how far up a tree you can go through open tunnels.

- `n` villages form a tree. Village `1` has the hospital. Every other village `v` has one tunnel to its upper village `parent[v]`, and going up always ends at village `1`.
- At the start every tunnel is open.

Then `q` events happen:

- `1 v` (with `v ≠ 1`): the tunnel between `v` and `parent[v]` changes state: open becomes closed, closed becomes open.
- `2 v`: an ambulance in village `v` drives **only upward**, through open tunnels.

**For every event of type 2, find the village closest to village `1` that it can reach.**

Write the function `highestReach(n, parent, events)` (in Python and C: `highest_reach`) that returns one village for every event of type 2.
