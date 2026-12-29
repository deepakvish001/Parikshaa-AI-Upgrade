For each day, find the cheapest set of cables that gives every locker power.

- There are `n` lockers and `m` possible cables. Cable `j` can join lockers `a[j]` and `b[j]` and costs `c[j]` rupees.
- A locker has power if it has its own power, or a chain of laid cables joins it to a locker that does.
- With all cables laid, every locker can reach every other.
- You get `q` independent days. On each day a list of `k` lockers have their own solar power.

**For each day, find the smallest total cost of cables that gives every locker power.**

Write the function `cableCosts(n, a, b, c, days)` (in Python and C: `cable_costs`) that returns the `q` costs in order.
