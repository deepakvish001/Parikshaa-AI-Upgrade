**Find the starting village that collects the most litres, and that number of litres.** If several starts tie, take the smallest village number.

- There are `n` villages. From village `i` the only road leads to village `nxt[i]`, which may be `i` itself.
- Village `i` has `milk[i]` litres ready.
- A van starts at a village of your choice and keeps following the roads.
- It collects a village's milk the first time it arrives there; the starting village counts too.
- The trip ends when the next village is one already visited.

Write `bestStart(n, nxt, milk)` (in Python and C: `best_start`).
