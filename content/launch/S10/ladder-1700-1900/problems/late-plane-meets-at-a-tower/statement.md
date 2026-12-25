There are `n` control towers. Tower `i` always hands a plane on to tower `nxt[i]` (it can be itself), and one hand-over takes one minute.

Plane A starts at tower `a` at minute `0` and is handed on every minute. Plane B stands at tower `b` until minute `w`, and only then starts being handed on: at minute `t ≤ w` it is still at `b`, and at minute `w + 1` it is at `nxt[b]`.

**For each question `a b w`, find the first minute at which both planes are at the same tower.** If that never happens, the answer is `-1`.

Write the function `meetingMinutes(n, nxt, queries)` (in Python and C: `meeting_minutes`) that returns one answer for each question.
