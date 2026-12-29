**For every `c` from `1` to `k`, find the smallest possible total loss of all farmers in lanes `1` to `c`.** There is one scale and `k` lanes of farmers.

- Weighing farmer `i` takes `t_i` minutes, without a break.
- From minute `0` until his own weighing **ends**, he loses `w_i` rupees a minute.
- The next farmer may come from any lane, but **only from its front**: nobody overtakes inside a lane.
- The scale is never idle while someone waits.

Treat each `c` as a separate day: only lanes `1, 2, ..., c` are there, all full from minute `0`.

Write `leastLosses(lanes)` (in Python and C: `least_losses`) that returns the `k` values. A lane is a list of pairs `(t, w)`, front first.
