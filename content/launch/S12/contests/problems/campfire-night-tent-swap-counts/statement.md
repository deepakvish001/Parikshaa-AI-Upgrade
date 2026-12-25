`n` tents stand in a circle, numbered `0` to `n - 1` clockwise. `n` scouts, also numbered `0` to `n - 1`, come back from the campfire in the dark. Every scout walks into one tent, and every tent gets exactly one scout.

The leader calls a scout **wrongly placed** if scout `i` is in tent `i` (his own tent), or in the tent `d` places clockwise from it, that is tent `(i + d) mod n` (his best friend's side).

**For every `m` from `0` to `n`, count the ways of placing the scouts so that exactly `m` scouts are wrongly placed.** Print each count modulo `998244353`.

Write the function `tentCounts(n, d)` (in Python and C: `tent_counts`) that returns the `n + 1` counts.
