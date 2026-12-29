Choose an order for `k` department sessions so that the total open time of all `m` complaints is as small as possible.

- Each complaint needs one or more departments.
- Every department holds exactly **one** session. The session of department `i` takes `d[i]` minutes.
- Sessions run one after another, with no breaks.
- A complaint is **open** from the start of the first session it needs until the end of the last session it needs. Sessions of other departments in between count too.

**Return the smallest possible total of open minutes, added over all complaints.**

Write the function `minOpenMinutes(d, complaints)` (in Python and C: `min_open_minutes`). Each complaint is given as a bit mask: bit `i - 1` is set when it needs department `i`.
