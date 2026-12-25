An engine on the test stand writes one letter every second: its vibration class. The whole test is the string `log` of length `n`.

A healthy engine **repeats every `p` seconds**: in the watched part `log[l..r]`, the readings at seconds `i` and `i + p` are equal whenever both are inside the part. The engineer knows that the sensor may have got **at most one reading** wrong.

**For every question `l r p`, decide whether changing at most one letter inside `log[l..r]` can make that part repeat every `p` seconds.** The questions do not change the log. Seconds are numbered from `1`.

Write the function `checkLog(log, queries)` (in Python and C: `check_log`) that returns `true` or `false` for each query `(l, r, p)`.
