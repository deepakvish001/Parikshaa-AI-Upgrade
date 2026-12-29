Choose one of three halls each day for the largest total, visiting each hall at least once.

A festival lasts `n` days and has halls 1, 2 and 3. Each day you watch in **exactly one** hall, and hall `h` on day `i` is worth `joy[i][h]` points.

- Each time the hall changes from one day to the next, it costs `walk` points. Staying costs nothing, and the first day has no cost.
- You must **visit every one of the three halls at least once**.

**Return the largest total: joy points minus walking costs.**

Write the function `bestFestival(n, walk, joy)` (in Python and C: `best_festival`) that returns it.
