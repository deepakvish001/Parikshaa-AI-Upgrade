Under updates, find the most valuable deal between a sender and a later receiver among houses `l` to `r`.

`n` houses are numbered in the direction power flows. House `i` can **send** power worth `s[i]`, and can **receive** with a benefit of `w[i]`.

A deal picks a sender `i` and a receiver `j` with `i < j`. Every span of wire between neighbours loses `c` units, so its value is `s[i] + w[j] - c * (j - i)`. It may be negative.

There are `q` events, in order:

- `1 i x y`: now `s[i] = x` and `w[i] = y`.
- `2 l r 0`: **print the largest value of a deal with `l ≤ i < j ≤ r`.**

Exactly one sender and one receiver must be chosen. Write the function `bestDeals(c, send, receive, events)` (in Python and C: `best_deals`) that returns the answers of the type 2 events.
