Choose the balls to swing at for the most runs, when each swing forces some blocks after it.

You face `n` balls, and the whole plan is known before the first. On ball `i` you may **swing** and score `runs[i]` runs. After a swing you must only **block** the next `rest[i]` balls and score nothing from them.

You may also block any ball by choice, and then nothing else changes. A rest that goes past the last ball is fine.

**Return the largest total runs you can score.**

Write the function `maxRuns(runs, rest)` (in Python and C: `max_runs`) that returns that total.
