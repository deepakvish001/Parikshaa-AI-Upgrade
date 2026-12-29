**Give each of `n` junctions `0`, `1` or `2` police teams so that team costs, fines and rule payments are as small as possible, and find this total.** At junction `i` the first team costs `a_i` rupees and the second `b_i` rupees more, with `b_i ≥ a_i`.

- **Busy roads.** `(u, v, p)` wants at least 2 teams in total at its two ends. Each missing team costs a fine `p`: `2p` with 0 teams, `p` with 1.
- **Leader rules.** `(u, v, q)` wants `u`, the leader, to have at least as many teams as `v`. Each team `v` has more than `u` costs `q`.

Write `cheapestDuty(cost, busy, rules)` (in Python and C: `cheapest_duty`) that returns it.
