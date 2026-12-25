A courier hub has `n` parcels and `m` riders. Parcel `i` must travel `dist[i]` km. Rider `j` drives at `speed[j]` km per hour. Before planning the day, the manager lists the time of **every** parcel-rider pairing: `dist[i] / speed[j]` hours, `n · m` times in all.

**Find the `k`-th smallest time in that list.** Equal times are counted as many times as they appear.

Write the function `kthTime(dist, speed, k)` (in Python and C: `kth_time`) that returns it.
