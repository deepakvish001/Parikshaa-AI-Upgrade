Pick chambers of a tree for rest ledges, at the least total cost, so that every upward run of `K` chambers has a ledge.

- There are `n` chambers. Chamber `1` is at the mouth. From every other chamber `i` a rope goes up to chamber `p_i`, and this is the only way out of it.
- A ledge in chamber `i` costs `c_i` rupees.
- A run is `K` chambers that follow each other on a climb: a chamber, the chamber its rope leads to, the next one up, and so on.
- **Every run must have at least one chamber with a ledge.** Runs may start at any chamber. A climb with fewer than `K` chambers up to the mouth has no run to check.

**Return the least total cost.**

Write `leastLedges(n, K, up, cost)` (in Python and C: `least_ledges`) that returns it.
