`n` passengers hold the tokens `1, 2, ..., n`, and you decide the order in which they reach the check-in desk. After each passenger is served, the board shows the **largest token served so far**. So the board shows a number exactly `n` times.

**Find an order in which the `n` numbers shown on the board add up to exactly `s`.** If many orders work, give the lexicographically smallest one: at the first place where two orders differ, the smaller token wins.

Write the function `buildQueue(n, s)` (in Python and C: `build_queue`) that returns the order. If no order works, return an empty list (in C: return `0`).
