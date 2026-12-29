For every meeting `(l, r)`, find the smallest possible start time.

- `n` spots are joined by `n - 1` paths, with exactly one way between any two spots. A path takes 1 minute.
- There are `m` keepers. Keeper `i` waits at spot `p[i]`; several may share a spot.
- For a meeting, keepers `l` to `r` are called. **Exactly one of them is excused** and does not come.
- All others start walking at the same moment to one meeting spot. The meeting starts when the last arrives.

You choose both the excused keeper and the spot. If `l = r`, nobody walks and the answer is 0.

Write the function `meetingTimes(n, edges, posts, queries)` (in Python and C: `meeting_times`). **Return one time, in minutes, for each meeting.**
