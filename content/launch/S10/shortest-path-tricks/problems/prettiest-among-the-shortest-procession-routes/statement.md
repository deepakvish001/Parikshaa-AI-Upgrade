**Find the largest score `X` for which some shortest route from village `1` to village `n` is good.** If village n cannot be reached, the answer is `-1`.

- Roads can be walked in both directions. Each road has a length and a **view score**.
- A **shortest route** is one with the smallest total length. There may be many of them.
- A route is **good for a score `X`** if **at least half of its roads** have a view score of `X` or more.
- Half is counted by the number of roads, not by length: a route of 5 roads needs at least 3 such roads, a route of 4 roads needs at least 2.

Write the function `bestView(n, roads)` (in Python and C: `best_view`) that returns this score. Each road is `u, v, len, view`.
