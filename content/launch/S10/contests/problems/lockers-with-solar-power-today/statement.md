A courier yard has `n` lockers. There are `m` possible cables: cable `j` can join lockers `a[j]` and `b[j]` and costs `c[j]` rupees to lay. A locker has power if it has its own power, or if a chain of laid cables joins it to a locker that has its own power. With all cables available, every locker can reach every other.

You get `q` independent days. On each day a list of `k` lockers have their own solar power.

**For each day, find the smallest total cost of cables that gives every locker power.**

Write the function `cableCosts(n, a, b, c, days)` (in Python and C: `cable_costs`) that returns the `q` costs in order.
