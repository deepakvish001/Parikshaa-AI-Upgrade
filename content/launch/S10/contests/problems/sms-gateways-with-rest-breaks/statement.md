A support company must send `k` reminder SMS. It has `n` gateways, and all of them start at second `0` and work at the same time.

Gateway `i` needs `a` seconds for one SMS. After every `c` SMS it must rest for `r` seconds, and then it starts the next SMS. So it sends a burst of `c` SMS, rests, sends the next burst, and so on. An SMS counts only when it is completely sent.

**Find the smallest second `T` by which all gateways together have completely sent at least `k` SMS.**

Write the function `earliestTime(k, gates)` (in Python and C: `earliest_time`) that returns `T`. Each gate is the triple `a, c, r`.
