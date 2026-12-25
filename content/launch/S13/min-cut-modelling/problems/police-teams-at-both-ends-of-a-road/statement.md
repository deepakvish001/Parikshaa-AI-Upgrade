On the night of a big festival, the traffic police place teams at the `n` junctions of a city. Each junction gets `0`, `1` or `2` teams. At junction `i` the first team costs `a_i` rupees and the second team costs `b_i` rupees more, with `b_i ≥ a_i`.

There are two kinds of extra payments.

- **Busy roads.** A busy road `(u, v, p)` should have at least 2 teams in total at its two ends. For each missing team the city pays a fine of `p`. So with 0 teams at both ends the fine is `2p`, and with 1 team in total it is `p`.
- **Leader rules.** A rule `(u, v, q)` says that `u` is the leader of `v` and should have at least as many teams as `v`. For each team that `v` has more than `u`, the city pays `q`.

**Choose the number of teams at every junction so that the total of team costs, fines and rule payments is as small as possible. Find this smallest total.**

Write the function `cheapestDuty(cost, busy, rules)` (in Python and C: `cheapest_duty`) that returns it.
