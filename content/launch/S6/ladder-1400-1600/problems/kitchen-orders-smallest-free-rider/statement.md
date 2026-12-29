**For every order, find the number of the rider who takes it.**

- There are `k` riders, numbered `1` to `k`, all free at minute `0`, and `n` orders.
- Order `i` comes in at minute `t[i]` and keeps a rider busy for `d[i]` minutes.
- Orders are handed out strictly in the order they came.
- If some rider is free, the free rider with the **smallest number** takes the order at once.
- If all are busy, the order waits and starts at the first minute some rider is free, again with the smallest free number.
- A rider who starts at minute `s` is free again at minute `s + d[i]`, and can take another order in that same minute. Later orders never jump ahead of a waiting one.

Write `assignRiders(k, t, d)` (in Python and C: `assign_riders`) that returns these numbers in order.
