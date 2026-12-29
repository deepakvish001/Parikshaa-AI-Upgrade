Count the pairs `(s, a)` that agree with every sighting of a clock hand.

- A clock has `m` marks, `0` to `m − 1`, on a round dial.
- The hand starts at mark `s` and jumps `a` marks forward on every tick, with `0 ≤ s < m` and `0 ≤ a < m`. Both are unknown.
- There are `n` sightings. Sighting `i` says that after `k_i` ticks the hand was on mark `v_i`: `(s + a·k_i) mod m = v_i`.
- Sightings are in no particular order.

**Count the pairs `(s, a)` that agree with every sighting, and find the smallest possible `s` among them.**

Write the function `settings(m, k, v)` that returns the two numbers. If no pair agrees, return `0` and `-1`.
