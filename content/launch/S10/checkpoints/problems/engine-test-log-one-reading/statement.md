For each query, say whether changing at most one letter can make part of the log repeat every `p` seconds.

- The log is a string `log` of length `n`. Seconds are numbered from `1`.
- A part `log[l..r]` **repeats every `p` seconds** if the letters at seconds `i` and `i + p` are equal whenever both are inside the part.
- At most one reading in the part may be wrong.

**For every `l r p`, decide whether changing at most one letter inside `log[l..r]` makes it repeat every `p` seconds.** Queries do not change the log.

Write the function `checkLog(log, queries)` (in Python and C: `check_log`) that returns `true` or `false` for each query `(l, r, p)`.
