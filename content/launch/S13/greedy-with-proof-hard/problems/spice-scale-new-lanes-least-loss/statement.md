The spice market in Guntur has one scale. Farmers stand in lanes with their sacks of chilli. Weighing farmer `i` takes `t_i` minutes, without a break. From minute `0` until his own weighing **ends**, the farmer loses `w_i` rupees a minute.

The clerk calls the next farmer. He may choose any lane each time, but he can take **only the farmer at its front**: nobody overtakes inside a lane. The scale is never idle while someone waits.

There are `k` lanes. Think of `k` separate days: on day `c`, only the lanes `1, 2, ..., c` are there, all full from minute `0`.

**For every `c` from `1` to `k`, find the smallest possible total loss of all farmers in the lanes `1` to `c`.**

Write the function `leastLosses(lanes)` (in Python and C: `least_losses`) that returns the `k` values. A lane is a list of pairs `(t, w)`, front first.
