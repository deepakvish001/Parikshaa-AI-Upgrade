An orange orchard near Nagpur has `n` plots. Water must reach all of them, so the plots will be joined by pipes.

There are `m` possible pipes. Pipe `i` joins the plots `u_i` and `v_i`, costs `c_i` rupees, and is made of plastic (`s_i = 0`) or of steel (`s_i = 1`). Two plots can have several possible pipes between them. All possible pipes together connect all plots.

A **plan** is a choice of exactly `n - 1` pipes that connects all plots. The state pays a grant for plans with a fixed number of steel pipes, but that number is not known yet.

**For every `k` from `0` to `n - 1`, find the cheapest plan with exactly `k` steel pipes.** If there is no such plan, the answer for this `k` is `-1`.

Write the function `leastCosts(n, pipes)` (in Python and C: `least_costs`) that returns the `n` answers.
