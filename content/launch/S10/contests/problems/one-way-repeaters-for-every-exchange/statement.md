`n` mobile towers are joined by `n - 1` links, so that there is exactly one path between any two towers.

The company will build its **exchange** at one tower. Signal travels only **away** from the exchange, never back towards it. The exchange tower sends a signal that reaches every tower at most `R` links further on. To cover the rest, the company may put **repeaters** on towers. A repeater has its own power supply and feed: it sends a fresh signal to its own tower and to every tower at most `R` links further away from the exchange, along paths that go on from it.

A tower is covered if the exchange or some repeater reaches it in this way.

**For every choice of the exchange tower from `1` to `n`, find the smallest number of repeaters that covers all towers.** The exchange itself is not counted as a repeater.

Write the function `repeaterCounts(n, R, links)` (in Python and C: `repeater_counts`) that returns the `n` answers.
