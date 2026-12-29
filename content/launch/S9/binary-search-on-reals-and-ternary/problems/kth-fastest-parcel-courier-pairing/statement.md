**Find the `k`-th smallest time among all parcel-rider pairings.** Equal times are counted as many times as they appear.

- There are `n` parcels and `m` riders.
- Parcel `i` must travel `dist[i]` km. Rider `j` drives at `speed[j]` km per hour.
- **Every** pairing gives one time: `dist[i] / speed[j]` hours, `n · m` times in all.

Write the function `kthTime(dist, speed, k)` (in Python and C: `kth_time`) that returns it.
