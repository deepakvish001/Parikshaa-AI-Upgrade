Find the smallest total effort to walk from the first camp to the last.

There are `n` camps numbered `1` to `n`, and camp `i` is at height `h[i]` metres. You start at camp `1` and must finish at camp `n`.

From camp `i` you may walk in one day to any of the next `k` camps, without stopping in between. A day from camp `i` to camp `j` needs effort equal to the height difference `|h[i] - h[j]|`. The number of days does not matter.

**Return the smallest total effort to reach camp `n`.**

Write the function `leastEffort(k, h)` (in Python and C: `least_effort`) that returns this total.
