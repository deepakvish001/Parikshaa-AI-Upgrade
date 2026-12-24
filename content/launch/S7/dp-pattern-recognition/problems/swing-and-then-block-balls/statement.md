Kiran faces `n` balls in a practice match. The bowling machine shows the whole plan before the first ball. On ball `i` he may **swing** and score `runs[i]` runs. A big swing tires him, so he must only **block** the next `rest[i]` balls and score nothing from them. He may also block any ball by choice, and then nothing else changes.

**Find the largest total runs Kiran can score.** A rest that goes past the last ball is fine.

Write the function `maxRuns(runs, rest)` (in Python and C: `max_runs`) that returns that total.
