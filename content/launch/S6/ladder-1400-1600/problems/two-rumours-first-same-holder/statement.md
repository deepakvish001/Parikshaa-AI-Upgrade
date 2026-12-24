A club has `n` members. Each member forwards every message he gets to one fixed member, `nxt[i]`, exactly one minute after receiving it. It may be himself.

There are `q` separate questions. In each one, at minute `0` one message is given to member `a` and another to member `b`. Both then travel by the same rule.

**For each question, find the first minute at which the same member holds both messages. If that never happens, the answer is -1.**

Write the function `meetMinutes(n, nxt, queries)` (in Python and C: `meet_minutes`) that returns one answer for each question.
