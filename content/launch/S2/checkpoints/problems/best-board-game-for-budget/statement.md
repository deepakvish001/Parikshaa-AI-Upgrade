**Find the number of the board game a class buys with `budget` rupees.** Games are numbered from `1`.

There are `n` games, game `i` has a `price` and some `stars`. The class buys **one** game costing at most `budget`, the one with the most stars. On equal stars it takes the cheapest; on equal cost too, the one listed first. If no game fits, the answer is `-1`.

Write `bestGame(n, budget, games)` (in Python and C: `best_game`), which returns this number.
