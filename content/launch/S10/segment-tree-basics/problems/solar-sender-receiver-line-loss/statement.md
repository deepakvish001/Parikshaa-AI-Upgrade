There are `n` houses on a power line, numbered in the direction in which power flows. House `i` has two prices: it can **send** power worth `s[i]`, and it can **receive** power with a benefit of `w[i]`.

A deal picks a sender `i` and a receiver `j` with `i < j`. Every span of wire between two neighbouring houses loses `c` units, so the value of the deal is `s[i] + w[j] - c * (j - i)`. It may be negative.

You get `q` events, in order:

- `1 i x y`: now `s[i] = x` and `w[i] = y`.
- `2 l r 0`: **print the largest value of a deal with `l ≤ i < j ≤ r`.**

Exactly one sender and one receiver must be chosen. Write the function `bestDeals(c, send, receive, events)` (in Python and C: `best_deals`) that returns the answers of the type 2 events.
