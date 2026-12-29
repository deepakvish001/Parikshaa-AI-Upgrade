There are `n` villages. For every `i ≥ 2` one path joins village `i` to an older village `par[i]`, which has a smaller number, so there is exactly one route between any two villages. Walking the path between `i` and `par[i]` takes `len[i]` minutes.

A warning starts in one village at minute `0`. A village that has it sends it to its neighbours **with runners, one after another**:

- briefing one runner takes exactly **1 minute**, and only one runner can be briefed at a time;
- the runner then walks the path, while the next one is briefed;
- so if a village gets the warning at minute `t`, the k-th runner it briefs reaches a neighbour at minute `t + k + walking time`;
- that neighbour then does the same with its other neighbours.

Every village chooses the order of its runners as well as possible. **For every village `s`, find the earliest minute by which all villages have the warning when it starts in `s`.**

Write the function `warningTimes(n, par, len)` (in Python and C: `warning_times`) that returns the `n` answers for `s = 1, 2, ..., n`.
