A strange clock has `m` marks, numbered `0` to `m − 1`, on a round dial. Its hand starts at some mark `s` and jumps `a` marks forward on every tick, with `0 ≤ s < m` and `0 ≤ a < m`. Both `s` and `a` have been forgotten.

You have `n` sightings. Sighting `i` says that after `k_i` ticks the hand was on mark `v_i`, so `(s + a·k_i) mod m = v_i`. The sightings are in no particular order.

**Count the pairs `(s, a)` that agree with every sighting, and find the smallest possible `s` among them.**

Write the function `settings(m, k, v)` that returns the two numbers. If no pair agrees, return `0` and `-1`.
