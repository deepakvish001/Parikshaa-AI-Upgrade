**Find how many colonies survive the winter, and how many nests they have in total.**

- There are `n` ant nests. Nest `i` has stored `g[i]` grains.
- There are `m` trails, and each joins two nests in both directions.
- Nests joined by trails, directly or through other nests, form one **colony** and share all their grain. A nest without trails is its own colony.
- A colony survives if it has at least `need` grains **for each of its nests**.

Write `winterSurvivors(n, g, u, v, need)` (in Python and C: `winter_survivors`). Trail `i` joins `u[i]` and `v[i]`. The list `g` starts with nest `1`, so the grain of nest `i` is at index `i - 1` in your code.
