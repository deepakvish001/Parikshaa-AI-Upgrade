The college fest runs an open mic. `n` acts sign up on a sheet. Act `i` signs up at minute `t[i]` and comes from hostel `h[i]`. The acts are numbered in the order of the sheet, so `t[1] ≤ t[2] ≤ ... ≤ t[n]`.

Every act takes exactly one minute. To keep it fair, after an act that starts at minute `m`, **no act of the same hostel may start at minutes `m+1` to `m+k`**.

At each whole minute the host looks at the acts that have signed up (`t[i] ≤` this minute), have not performed, and whose hostel is allowed now. **The one highest on the sheet performs.** If there is no such act, the stage stays empty for that minute.

**Find the minute at which each act starts.**

Write the function `stageTimes(n, k, t, h)` (in Python and C: `stage_times`) that returns the `n` minutes, in the order of the sheet.
