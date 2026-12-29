A monitor, switched on at time 0, logs `n` announcements. Announcement `i` comes `g[i]` seconds after the previous one (the first, after time 0) and has loudness `v[i]`. So it happens at time `t[i] = g[1] + g[2] + ... + g[i]`. A gap can be `0`.

Right after each announcement, the screen shows the **loudest announcement of the last `w` seconds**: the largest `v[j]` over all `j ≤ i` with `t[i] − t[j] ≤ w`. Announcement `i` itself counts, and so does one made at exactly `t[i] − w`.

**For every announcement, print the number on the screen.**

Write the function `loudestRecent(g, v, w)` (in Python and C: `loudest_recent`) that returns these `n` numbers. The window is set by **time**, not by a count of announcements: after a long gap, many can leave at once. Looking back over every announcement in the window is too slow when `w` is large.
