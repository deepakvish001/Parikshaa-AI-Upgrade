Find the most parcels a porter can deliver, and the most stamina left with that count.

- There are `n` parcels, one for each of `n` villages. Each delivery is one round trip from the bazaar.
- The porter starts with `start` units of stamina and can never hold more than `cap`.
- To set out for village `i` they need at least `need[i]` units. The trip uses exactly `need[i]`, then the village feeds them `food[i]`. Anything above `cap` is lost.
- Villages may be picked in any order, each at most once, and they may stop at any time.

**Find the largest number of parcels. Among all ways to reach it, find the largest stamina at the end.**

Write the function `bestRound(cap, start, need, food)` (in Python and C: `best_round`) that returns these two numbers.
