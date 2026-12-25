A sports shop packs `n` items of a school's order into cartons. The items go in **in the given order**: a carton takes some next items, then it is closed. The shop has only `k` cartons. One carton can hold **at most `c` items**, and the total weight in it can be at most `W`, the strength of the cartons.

**Find the smallest strength `W` with which the whole order fits.** If the order cannot fit even with very strong cartons, the answer is `-1`.

Write the function `smallestStrength(k, c, weight)` (in Python and C: `smallest_strength`) that returns `W` or `-1`.
