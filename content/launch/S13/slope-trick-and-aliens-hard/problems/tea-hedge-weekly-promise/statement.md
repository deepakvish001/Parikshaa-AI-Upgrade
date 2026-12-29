**Over `n` weeks, sum the cheapest cost of reshaping the hedge with one bush fixed.** `n` bushes stand in a row; bush `i` is `height[i]` cm above a mark.

A shaped hedge is a gentle stair: no bush is lower than the one before, nor more than `step` cm higher.

Changing a bush by one cm costs 1 rupee. New heights are integers and at least 0.

In week `i`, bush `i` must be exactly `promise[i]` cm high. Afterwards all bushes return to `height[1..n]`, so every week starts from the same hedge.

Write `totalTrim(n, step, height, promise)` (in Python and C: `total_trim`) that returns the total cost of all weeks.
