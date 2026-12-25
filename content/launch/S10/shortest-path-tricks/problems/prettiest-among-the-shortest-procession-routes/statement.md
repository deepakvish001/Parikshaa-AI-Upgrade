A wedding procession goes from village `1` to village `n`. Roads can be walked in both directions. Each road has a length and a **view score**.

The elders agree on one thing only: the procession must take **a shortest route** (smallest total length). There may be many shortest routes.

A route is called **good for a score `X`** if **at least half of its roads** have a view score of `X` or more. Half is counted by the number of roads, not by length: a route of 5 roads needs at least 3 such roads, a route of 4 roads needs at least 2.

**Find the largest `X` for which some shortest route is good.** If village n cannot be reached, the answer is `-1`.

Write the function `bestView(n, roads)` (in Python and C: `best_view`) that returns this score. Each road is `u, v, len, view`.
