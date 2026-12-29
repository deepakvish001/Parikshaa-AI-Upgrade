**For each question, find the first minute at which the same member holds both messages. If that never happens, the answer is -1.**

- There are `n` members. Member `i` forwards every message to one fixed member `nxt[i]`, exactly one minute after receiving it. It may be himself.
- There are `q` separate questions. In each, at minute `0` one message is given to member `a` and another to member `b`.

Write `meetMinutes(n, nxt, queries)` (in Python and C: `meet_minutes`) that returns one answer for each question.
