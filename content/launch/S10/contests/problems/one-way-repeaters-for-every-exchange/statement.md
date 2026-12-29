For every choice of root, find the fewest repeaters that cover all towers.

- `n` towers are joined by `n - 1` links, so there is one path between any two towers.
- The **exchange** is at one tower. Signal travels only **away** from it, never back towards it.
- The exchange's signal reaches every tower at most `R` links further on.
- A **repeater** on a tower sends a fresh signal to its own tower and to every tower at most `R` links further away from the exchange, along paths that go on from it.
- A tower is covered if the exchange or some repeater reaches it this way.

**For every exchange tower from `1` to `n`, find the smallest number of repeaters that covers all towers.** The exchange is not counted as a repeater.

Write the function `repeaterCounts(n, R, links)` (in Python and C: `repeater_counts`) that returns the `n` answers.
