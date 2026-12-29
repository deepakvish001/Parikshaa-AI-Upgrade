**Find the smallest time to take a film reel from cinema `1` to cinema `n`, and the number of the offer to build.**

- There are `m` two-way roads between cinemas. A road joins `a` and `b` and takes `t` minutes.
- There are `k` offers, numbered `1` to `k` in input order. Offer `i` would add a two-way road between `a` and `b` that takes `w` minutes.
- **At most one** offer can be built.
- If building nothing is just as fast as the best offer, the number is `0`. If several offers give the best time, take the smallest number.

If `n` cannot be reached even with one offer, the answer is `-1 0`.

Write `bestShortcut(n, roads, offers)` (in Python and C: `best_shortcut`).
