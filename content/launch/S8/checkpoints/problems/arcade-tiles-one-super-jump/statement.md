An arcade game has `n` tiles in a row. Tile `i` shows `point[i]`, which may be negative. You start on tile `1` and must finish on tile `n`. A normal jump goes forward by `1` to `k` tiles. **At most once in the game** you may make a **super jump**, which goes forward by any number of tiles. Your score is the sum of the points of all tiles you land on, including tile `1` and tile `n`.

**Find the largest score you can finish with.**

Write the function `bestScore(k, point)` (in Python and C: `best_score`) that returns it.
