Find the first second by which `k` SMS have been completely sent.

- There are `n` gateways. All start at second `0` and work at the same time.
- Gateway `i` needs `a` seconds for one SMS.
- After every `c` SMS it rests `r` seconds, then starts the next SMS.
- An SMS counts only when completely sent.

**Find the smallest second `T` by which all gateways together have completely sent at least `k` SMS.**

Write the function `earliestTime(k, gates)` (in Python and C: `earliest_time`) that returns `T`. Each gate is the triple `a, c, r`.
