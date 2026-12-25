A game shop has `n` board games. Game `i` has a `price` and a number of `stars`. Your class has `budget` rupees and wants to buy **one** game that costs at most `budget`.

The class picks the game with the most stars. If several games have the same stars, it picks the cheapest of them. If they also cost the same, it picks the one that comes first in the list.

**Find the number of the game the class buys.** Games are numbered from `1`. If no game fits the budget, the answer is `-1`.

Write the function `bestGame(n, budget, games)` (in Python and C: `best_game`) that returns this number.
