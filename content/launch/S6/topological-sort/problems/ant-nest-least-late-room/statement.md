An ant nest has `n` rooms and only **one** digging team. Room `i` takes `t_i` hours and the queen wants it finished by hour `d_i`. A rule `u v` means: room `u` must be finished before room `v` is started.

The team starts at hour `0`, digs one room at a time without stopping, and you choose the order. A room finished at hour `f` is **late** by `f - d_i` hours if `f > d_i`, and by `0` otherwise. Only the **worst** room matters.

**Find the smallest possible value of the largest lateness over all rooms. If the rules make it impossible to dig all rooms, print `-1`.**

Write the function `smallestLateness(t, d, rules)` (in Python and C: `smallest_lateness`).
