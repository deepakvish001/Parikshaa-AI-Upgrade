A trekking group walks past `n` camps on a hill, numbered `1` to `n`. Camp `i` is at height `h[i]` metres. They start at camp `1` and must finish at camp `n`. From camp `i` they may walk in one day to any of the next `k` camps, without stopping in between. A day from camp `i` to camp `j` needs effort equal to the height difference `|h[i] - h[j]|`.

**Find the smallest total effort to reach camp `n`.** The number of days does not matter.

Write the function `leastEffort(k, h)` (in Python and C: `least_effort`) that returns this total.
