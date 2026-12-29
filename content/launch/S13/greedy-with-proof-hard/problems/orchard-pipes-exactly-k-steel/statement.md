**For every `k` from `0` to `n - 1`, find the cheapest way to connect all `n` plots using exactly `k` steel pipes.**

There are `m` possible pipes. Pipe `i` joins plots `u_i` and `v_i`, costs `c_i` rupees, and is plastic (`s_i = 0`) or steel (`s_i = 1`). Two plots can have several possible pipes. All possible pipes together connect all plots.

A **plan** is a choice of exactly `n - 1` pipes that connects all plots. If there is no plan with exactly `k` steel pipes, the answer for this `k` is `-1`.

Write `leastCosts(n, pipes)` (in Python and C: `least_costs`) that returns the `n` answers.
