Order the tokens `1, 2, ..., n` so that the running maximums add up to exactly `s`.

`n` passengers hold these tokens, and you decide the order in which they are served. After each passenger, the board shows the **largest token served so far**, so it shows a number exactly `n` times.

**The `n` numbers shown must add up to exactly `s`.** If many orders work, give the lexicographically smallest one: at the first place where two orders differ, the smaller token wins.

Write the function `buildQueue(n, s)` (in Python and C: `build_queue`) that returns the order. If no order works, return an empty list (in C: return `0`).
