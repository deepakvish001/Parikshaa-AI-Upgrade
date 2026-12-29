You write house numbers `first`, `first + 1`, `first + 2`, and so on, with `tiles` blank tiles. Each **digit** uses one tile, so house `407` uses 3 tiles. **Find the number of the last house that gets its full number.**

- A house is numbered only if there are tiles for **all** its digits.
- You stop at the first house you cannot finish, and never skip a house.
- If even house `first` cannot be finished, the answer is `0`.

Write the function `lastPainted(first, tiles)` (in Python and C: `last_painted`) that returns this number.
