There are `n` valves. Each valve `i` gets an **opening** `t_i`, an integer from `0` to `K`. There are `m` rules, each about two valves `u` and `v` (possibly the same) and a number `c`:

- type `1`: `t_u + t_v ≤ c`,
- type `2`: `t_u + t_v ≥ c`,
- type `3`: `t_u - t_v ≤ c`.

**Find openings that obey all the rules, or say that none exist.** If several settings work, you may give any one of them.

Write the function `valveSettings(n, k, rules)` (in Python and C: `valve_settings`) that returns the `n` openings, or an empty list if there are none.
