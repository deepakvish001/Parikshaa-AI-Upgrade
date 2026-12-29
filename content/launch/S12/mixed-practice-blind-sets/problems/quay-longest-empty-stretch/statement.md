**Add up the gap over all possible choices**, modulo `1000000007`.

- A straight quay has `n` mooring posts in a row.
- Exactly `k` identical boats tie up at `k` different posts. Every choice of the `k` posts is possible.
- For one choice, the **gap** is the largest number of free posts standing next to each other. A run at either end of the quay counts too.

Write the function `gapTotal(n, k)` (in Python and C: `gap_total`) that returns this sum.
