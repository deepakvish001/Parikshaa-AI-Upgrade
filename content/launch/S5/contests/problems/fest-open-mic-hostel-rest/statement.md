Find the minute at which each act starts, when a hostel must rest for `k` minutes after performing.

`n` acts sign up on a sheet. Act `i` signs up at minute `t[i]` and is from hostel `h[i]`. Acts are numbered in sheet order, so `t[1] ≤ t[2] ≤ ... ≤ t[n]`.

Every act takes one minute. After an act that starts at minute `m`, **no act of the same hostel may start at minutes `m+1` to `m+k`**.

At each whole minute, among the acts that have signed up (`t[i] ≤` this minute), have not performed and whose hostel is allowed now, **the one highest on the sheet performs**. If there is none, the stage stays empty for that minute.

**Return the `n` start minutes in sheet order.**

Write the function `stageTimes(n, k, t, h)` (in Python and C: `stage_times`).
