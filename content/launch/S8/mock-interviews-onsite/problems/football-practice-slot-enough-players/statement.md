A football club has `n` players. A coach wants a passing drill that lasts `d` minutes inside the training day, which runs from minute `0` to minute `T`. Players may swap in and out: the drill works if **at every minute at least `k` players are free**.

You are given `b` busy times. Each says that player `p` is busy from minute `a` up to, but not including, minute `e`. The busy times of one player never overlap.

**Find the earliest minute at which the drill can start, or `-1` if there is none.** The drill must end by minute `T`.

Write the function `earliestSlot(n, k, d, T, busy)` (in Python and C: `earliest_slot`).
