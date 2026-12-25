A deep cave has `n` chambers. Chamber `1` is at the mouth. From every other chamber `i` a rope goes up to chamber `p_i`, and this is the only way out of it.

Climbing is hard, so you may cut a **rest ledge** in some chambers. A ledge in chamber `i` costs `c_i` rupees.

The safety rule looks at every run of `K` chambers that follow each other on a climb: a chamber, the chamber its rope leads up to, the next one up, and so on, `K` chambers in all. **Every such run must have at least one chamber with a ledge.** Runs may start at any chamber, and a climb with fewer than `K` chambers up to the mouth has no run to check.

**Find the least total cost of ledges that satisfies the rule.**

Write the function `leastLedges(n, K, up, cost)` (in Python and C: `least_ledges`) that returns it.
