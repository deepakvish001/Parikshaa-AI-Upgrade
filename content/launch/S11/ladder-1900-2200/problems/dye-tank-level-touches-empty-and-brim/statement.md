A dye tank's level goes from `0` (empty) to `H` (full). It starts the day at `s`, makes exactly `n` moves, and ends at `e`. **Count the different move sequences in which the tank is empty at some moment and full at some moment, modulo `1000000007`.**

- Each move either pours one can in (level `+1`) or draws one can out (level `-1`).
- The level can never go below `0` or above `H`.
- The start and the end of the day count as moments.

Such a day is called a **deep-clean day**.

Write the function `countDays(n, h, s, e)` (in Python and C: `count_days`) that returns this count.
