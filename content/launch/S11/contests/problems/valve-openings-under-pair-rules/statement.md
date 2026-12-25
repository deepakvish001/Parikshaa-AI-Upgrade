An engine test stand has `n` valves. Each valve `i` gets an **opening** `t_i`, an integer from `0` to `K`. The safety sheet has `m` rules, and every rule is about two valves `u` and `v` (they may be the same valve) and a number `c`:

- type `1`: `t_u + t_v ≤ c` (the two valves share a fuel line),
- type `2`: `t_u + t_v ≥ c` (together they must deliver enough),
- type `3`: `t_u - t_v ≤ c` (one may not be opened much more than the other).

**Find openings that obey all the rules, or say that none exist.** If several settings work, you may give any one of them.

Write the function `valveSettings(n, k, rules)` (in Python and C: `valve_settings`) that returns the `n` openings, or an empty list if there are none.
