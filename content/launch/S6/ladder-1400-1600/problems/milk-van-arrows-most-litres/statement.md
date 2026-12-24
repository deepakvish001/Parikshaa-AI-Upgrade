A dairy has `n` collection villages. From village `i` the only allowed road for the milk van leads to village `nxt[i]` (it may lead back into `i` itself). Village `i` has `milk[i]` litres ready.

The van starts at a village of your choice and keeps following the roads. It collects a village's milk the first time it arrives there, and the starting village counts too. The trip ends when the next village is one it has already visited.

**Find the starting village that collects the most litres, and that number of litres.** If several starts collect the same most, take the smallest village number.

Write the function `bestStart(n, nxt, milk)` (in Python and C: `best_start`).
