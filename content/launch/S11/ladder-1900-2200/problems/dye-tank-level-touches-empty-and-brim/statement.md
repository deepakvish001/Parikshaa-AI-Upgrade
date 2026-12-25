A dye tank has level marks from `0` (empty) to `H` (full to the brim). In the morning it is at mark `s`. During the day exactly `n` moves happen, one after another. Each move either pours one can in (level `+1`) or draws one can out (level `-1`). The level can never go below `0` or above `H`. In the evening the tank is at mark `e`.

The foreman wants a **deep-clean day**: at some moment of the day the tank was empty, and at some moment it was full. The morning and the evening count as moments.

**Count the different move sequences that give a deep-clean day, modulo `1000000007`.**

Write the function `countDays(n, h, s, e)` (in Python and C: `count_days`) that returns this count.
