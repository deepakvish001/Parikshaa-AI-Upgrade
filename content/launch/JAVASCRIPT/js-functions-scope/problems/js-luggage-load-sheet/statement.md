**Write two functions that accept any number of arguments.**
- `joinGroups(...)` receives any number of arrays (groups of bag weights, maybe none) and returns one array with all their numbers, in order.
- `loadSheet(limit, ...)` receives the limit and then any number of bag weights **as separate arguments** (maybe none). It returns an array of three numbers: how many bags there are, the total weight of the bags that are at most `limit`, and how many bags are heavier than `limit`.

The program calls `joinGroups(g1, g2, ...)` and then `loadSheet(limit, w1, w2, ...)` with the joined weights spread out.
