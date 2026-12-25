A call centre has `k` departments and `m` open complaints. Each complaint needs one or more of the departments.

Tomorrow every department holds exactly **one** callback session, in which it calls all the customers who need it. The session of department `i` takes `d[i]` minutes. There is only one calling room, so the sessions run one after another, with no breaks, in an order that you choose.

A complaint is **open** from the start of the first session it needs until the end of the last session it needs. Sessions of other departments that run in between count too.

**Choose the order of the sessions so that the total number of open minutes, added over all complaints, is as small as possible, and find that total.**

Write the function `minOpenMinutes(d, complaints)` (in Python and C: `min_open_minutes`) that returns it. Each complaint is given as a bit mask: bit `i - 1` is set when it needs department `i`.
