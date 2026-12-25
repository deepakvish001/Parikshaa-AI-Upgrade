A long corridor of a coal mine is flooded. A robot collects coal samples in it. There are `n` samples. Sample `i` comes loose at second `t[i]`, at metre `x[i]` of the corridor and at depth `d[i]`, and it is worth `v[i]` rupees. The robot gets it only if it is at exactly this metre and this depth at exactly this second. After that the sample is lost.

The robot moves like this:

- Along the corridor it walks in both directions, at most **1 metre per second**. It may also stand still. Every metre it walks costs `c` rupees.
- It can sink to any larger depth at any moment. This takes no time and costs nothing. It can **never** come up again.

The robot is let down for free at any metre, depth and second you like. It need not take every sample it could take. Samples with the same `t`, `x` and `d` can all be taken together.

**Find the largest possible earning: the worth of the taken samples minus the cost of the walking.**

Write the function `bestEarning(c, samples)` (in Python and C: `best_earning`) that returns this number.
