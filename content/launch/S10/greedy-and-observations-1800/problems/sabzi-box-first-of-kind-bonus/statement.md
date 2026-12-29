Pick exactly `k` packets to get the largest score.

There are `n` packets. Packet `i` holds the vegetable `kind[i]` and has value `value[i]`. There are `m` vegetables in all.

The score is the total value of the chosen packets, plus `bonus[t]` for every vegetable `t` that has **at least one** chosen packet. A vegetable's bonus is added only once, however many of its packets are taken.

**Return the largest possible score.**

Write the function `bestBox(k, bonus, kind, value)` (in Python and C: `best_box`).
