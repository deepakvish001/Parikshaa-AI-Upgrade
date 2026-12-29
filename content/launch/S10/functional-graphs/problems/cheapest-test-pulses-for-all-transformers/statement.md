Choose where to start test pulses so that every transformer is tested at the smallest cost.

- `n` transformers, `1` to `n`. Transformer `i` has exactly one outgoing line, to `to[i]` (maybe itself).
- A pulse started at `i` costs `cost[i]` rupees. It tests `i`, then `to[i]`, then `to[to[i]]`, and moves for ever.
- You may start any number of pulses.

**Test every transformer at the smallest total cost. Report how many pulses you start and the total cost.**

Write the function `cheapestPulses(n, to, cost)` (in Python and C: `cheapest_pulses`) that returns these two numbers.
