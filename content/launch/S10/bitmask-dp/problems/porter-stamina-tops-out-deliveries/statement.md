Dorje is a porter at Kalpa bazaar. There are `n` parcels, one for each of `n` mountain villages. He makes one delivery at a time: he walks from the bazaar to the village and back.

He starts the day with `start` units of stamina and can never hold more than `cap`. To set out for village `i` he needs at least `need[i]` units. The trip uses exactly `need[i]` units, and then the village feeds him `food[i]` units. Whatever goes above `cap` is lost.

He may pick the villages in any order, visits each at most once, and may stop at any time.

**Find the largest number of parcels he can deliver. Among all ways to deliver that many, find the largest stamina he can have at the end.**

Write the function `bestRound(cap, start, need, food)` (in Python and C: `best_round`) that returns these two numbers.
