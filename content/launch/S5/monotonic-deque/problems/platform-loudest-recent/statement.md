Itarsi Junction has a noise monitor on platform 3. It logs every public announcement with two numbers: how many seconds passed since the previous announcement, and how loud this one was, in decibels. The monitor was switched on at time 0, so the first gap counts from then. Two announcements can happen in the same second (a gap of `0`), from two different speakers.

So announcement `i` happens at time `t[i] = g[1] + g[2] + ... + g[i]` and has loudness `v[i]`.

Right after each announcement, the screen shows the **loudest announcement of the last `w` seconds**: the largest `v[j]` over all announcements `j ≤ i` with `t[i] − t[j] ≤ w`. Announcement `i` itself always counts, and so does every announcement made at exactly `t[i] − w`.

**For every announcement, print the number on the screen.**

Write the function `loudestRecent(g, v, w)` (in Python and C: `loudest_recent`) that returns these `n` numbers. The window is set by **time**, not by a number of announcements: after a long quiet gap, many announcements can leave the window at once. Looking back over every announcement in the window is too slow when `w` is large.
