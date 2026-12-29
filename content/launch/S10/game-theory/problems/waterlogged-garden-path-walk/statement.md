Find the smallest first move that wins a marker game on a path.

- The path has tiles `0, 1, ..., n`, with the gate at tile `0`. Some tiles are under water.
- A shared marker starts on tile `n`. Meera and Kabir move it in turns, Meera first.
- A turn moves it from tile `x` to `x - d`, where `1 ≤ d ≤ k` and `x - d ≥ 0`.
- It **may jump over** wet tiles but **must not stop** on one.
- A player with no allowed move loses. Both play as well as possible.

**Find the number of tiles `d` that Meera should move on her first turn to be sure of winning.** If several work, give the smallest. If none does, give `0`.

Write the function `shortestWin(n, k, path)` (in Python and C: `shortest_win`). `path[i]` is `.` for a dry tile and `#` for a wet tile.
