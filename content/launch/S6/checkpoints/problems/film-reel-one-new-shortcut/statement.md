A film reel must go from cinema `1` to cinema `n`. There are `m` two-way roads between cinemas; a road joins `a` and `b` and takes `t` minutes.

The town offers `k` new roads. Offer `i` would join `a` and `b` (two-way) and take `w` minutes. The town can build **at most one** of them.

**Find the smallest time to take the reel from `1` to `n`, and the number of the offer to build.** Offers are numbered `1` to `k` in input order. If building nothing is just as fast as the best offer, the number is `0`. If several offers give the best time, take the smallest number. If `n` cannot be reached even with one offer, the answer is `-1 0`.

Write the function `bestShortcut(n, roads, offers)` (in Python and C: `best_shortcut`).
