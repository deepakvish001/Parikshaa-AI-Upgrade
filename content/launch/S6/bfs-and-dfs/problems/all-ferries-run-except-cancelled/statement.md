A lake has `n` islands. On a normal day there is a direct one-way ferry from **every** island to **every** other island. Today `m` of these ferries are cancelled. Cancelled ferry `i` is the one from island `u[i]` to island `v[i]`. The ferry in the opposite direction still runs, unless it is in the list too.

Lata starts at island `s`. The **ride distance** of an island is the fewest rides she needs to get there, and `D` is the largest ride distance among the islands she can reach.

**Find three numbers: `D`, how many islands have ride distance `D`, and how many islands she cannot reach at all.**

Write the function `farthestIslands(n, u, v, s)` (in Python and C: `farthest_islands`).
