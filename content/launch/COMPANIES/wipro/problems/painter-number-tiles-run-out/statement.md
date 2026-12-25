A painter is putting new numbers on the houses of a long street. He starts at house `first` and goes on in order: `first`, `first + 1`, `first + 2`, and so on. He has `tiles` blank tiles. Each **digit** of a house number uses one tile, so house `407` uses 3 tiles.

A house is numbered only if the painter has tiles for **all** its digits. He stops at the first house he cannot finish. He never skips a house.

**Find the number of the last house that gets its full number.** If even house `first` cannot be finished, the answer is `0`.

Write the function `lastPainted(first, tiles)` (in Python and C: `last_painted`) that returns this number.
