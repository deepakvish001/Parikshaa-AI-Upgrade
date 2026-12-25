A stall in the mandi makes a festival box. On the counter are `n` packets. Packet `i` holds the vegetable `kind[i]` and has value `value[i]`. There are `m` vegetables in all.

The box takes **exactly `k` packets**. Its score is the total value of the packets, plus `bonus[t]` for every vegetable `t` that has **at least one** packet in the box. A vegetable's bonus is added only once, however many of its packets are taken.

**Find the largest possible score.**

Write the function `bestBox(k, bonus, kind, value)` (in Python and C: `best_box`).
