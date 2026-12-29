One team digs `n` rooms one at a time. Choose the order so that the largest lateness is as small as possible.

- Room `i` takes `t_i` hours and should be finished by hour `d_i`.
- A rule `u v` means: room `u` must be finished before room `v` is started.
- The team starts at hour `0` and digs without stopping.
- A room finished at hour `f` is **late** by `f - d_i` hours if `f > d_i`, and by `0` otherwise.

**Print the smallest possible value of the largest lateness over all rooms. If the rules make it impossible to dig all rooms, print `-1`.**

Write the function `smallestLateness(t, d, rules)` (in Python and C: `smallest_lateness`).
