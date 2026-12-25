A hill region has `n` villages joined by `n - 1` roads, and there is exactly one way between any two villages. The roads are described from village `1`: every other village `v` has a road to its **upper village** `parent[v]`, one step closer to village `1`.

The district is putting up signposts. A query is a pair `(u, t)`: a traveller stands in village `u` and wants to go to village `t`. **For every query, find the first village the traveller reaches after leaving `u` on the way to `t`.** If `u` and `t` are the same village, the answer is `u`.

Write the function `nextVillages(n, parent, queries)` (in Python and C: `next_villages`) that returns one village for every query.
