Find the cups of batter for day `n`, modulo `1000000007`.

- Day `1` needs `a` cups and day `2` needs `b` cups.
- From day `3` on, the cups of a day are `p` times the cups of the day before, plus `q` times the cups of two days before.

**Return the cups for day `n` modulo `1000000007`** (the remainder after division).

Write the function `batterCups(n, a, b, p, q)` (in Python and C: `batter_cups`) that returns this value.
