**Find three numbers: `D`, how many islands have ride distance `D`, and how many islands cannot be reached from island `s` at all.**

- There are `n` islands. Normally there is a direct one-way ferry from **every** island to **every** other island.
- Today `m` ferries are cancelled. Cancelled ferry `i` goes from island `u[i]` to island `v[i]`. The opposite ferry still runs, unless it is in the list too.
- The **ride distance** of an island is the fewest rides needed to get there from `s`.
- `D` is the largest ride distance among the islands that can be reached.

Write `farthestIslands(n, u, v, s)` (in Python and C: `farthest_islands`).
