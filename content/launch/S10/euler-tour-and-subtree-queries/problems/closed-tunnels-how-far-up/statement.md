A mountain district has `n` villages. Village `1` has the big hospital. Every other village `v` is joined by one tunnel to its **upper village** `parent[v]`, and going upward again and again always ends at village `1`.

At the start every tunnel is open. Then `q` events happen one by one:

- `1 v` (with `v ≠ 1`): the tunnel between `v` and `parent[v]` changes its state. An open tunnel becomes closed, and a closed one opens again.
- `2 v`: an ambulance stands in village `v`. It drives **only upward**, through open tunnels.

**For every event of type 2, find the village closest to village `1` that the ambulance can reach.**

Write the function `highestReach(n, parent, events)` (in Python and C: `highest_reach`) that returns one village for every event of type 2.
