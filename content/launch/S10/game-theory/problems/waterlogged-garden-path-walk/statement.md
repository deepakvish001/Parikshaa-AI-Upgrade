A garden path has tiles `0, 1, ..., n`. The gate is at tile `0`. Some tiles are under water. Meera and Kabir share one umbrella marker that starts on tile `n`, and they move it in turns. Meera moves first.

In one turn a player moves the marker from tile `x` to a tile `x - d`, where `1 ≤ d ≤ k` and `x - d ≥ 0`. The marker **may jump over** wet tiles, but it **must not stop** on one. A player who has no allowed move loses. Both play as well as possible.

**Find the number of tiles `d` that Meera should move on her first turn to be sure of winning.** If several such `d` exist, give the smallest. If Meera cannot be sure of winning, give `0`.

Write the function `shortestWin(n, k, path)` (in Python and C: `shortest_win`). `path[i]` is `.` for a dry tile and `#` for a wet tile.
