A night zoo has `n` spots, joined by `n - 1` paths, so there is exactly one way between any two spots. Walking one path takes 1 minute.

There are `m` keepers. Keeper `i` waits at spot `p[i]`; several keepers may wait at the same spot. For a meeting, the keepers numbered `l` to `r` are called. **Exactly one of the called keepers is excused** and does not come. All the others start walking at the same moment to one meeting spot, which you choose. The meeting starts when the last of them arrives.

**For every meeting `(l, r)`, find the smallest possible start time in minutes.** You choose both the excused keeper and the spot. If `l = r`, nobody has to walk and the answer is 0.

Write the function `meetingTimes(n, edges, posts, queries)` (in Python and C: `meeting_times`) that returns one time for each meeting.
