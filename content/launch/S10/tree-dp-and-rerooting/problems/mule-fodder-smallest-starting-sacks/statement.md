A muleteer takes vaccine to `n` hill villages. For every `i ≥ 2` one path joins village `i` to an older village `par[i]`, which has a smaller number, so there is exactly one route between any two villages. He starts in village `1`, visits every village and comes back to village `1`.

His mule eats fodder. **Walking the path between `i` and `par[i]` eats `eat[i]` kg, each time it is walked.** The first time the mule enters a village, the villagers give `gift[v]` kg of fodder. Village `1` gives its gift before the start. The mule can carry any amount, but **the stock may never go below 0**, not even in the middle of a path.

The path to a village is steep, so **every path is walked exactly twice**: once down and once back. That means once he goes from `par[i]` to `i`, he must finish all villages beyond `i` before coming back.

**Find the smallest number of kg he must carry at the start.** He may choose the order of the visits.

Write the function `smallestStart(n, gift, par, eat)` (in Python and C: `smallest_start`).
