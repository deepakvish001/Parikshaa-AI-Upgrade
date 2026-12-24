There are `n` ant nests. Nest `i` has stored `g[i]` grains. There are `m` trails, and each joins two nests in both directions. Nests joined by trails, directly or through other nests, form one **colony** and share all their grain. A nest without trails is a colony of its own.

For winter, a colony needs at least `need` grains **for each of its nests**. A colony with that much survives.

**Find how many colonies survive, and how many nests they have in total.**

Write the function `winterSurvivors(n, g, u, v, need)` (in Python and C: `winter_survivors`). Trail `i` joins `u[i]` and `v[i]`. The list `g` starts with nest `1`, so the grain of nest `i` is at index `i - 1` in your code.
