**Find the largest earning: the worth of the collected samples minus the walking cost.** A corridor has `n` samples. Sample `i` is available only at second `t[i]`, metre `x[i]` and depth `d[i]`, and is worth `v[i]` rupees. The robot must be exactly there at exactly that second.

The robot:

- walks either way, at most **1 metre per second**, or stands still; each metre costs `c` rupees;
- sinks to any larger depth at any moment, taking no time and no money, and can **never** come up.

It starts for free at any metre, depth and second. It need not take every sample it could. Samples with the same `t`, `x` and `d` can all be taken together.

Write `bestEarning(c, samples)` (in Python and C: `best_earning`) that returns this number.
