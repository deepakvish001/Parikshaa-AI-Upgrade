Find the farthest camp you can reach using `k` ropes and `E` units of energy on the climbs.

`n` camps are numbered from 0, camp `i` at height `h[i]` metres. Start at camp 0 and go to the next camp each time. Going down or level costs nothing. A climb of `d = h[i + 1] - h[i]` metres needs either:

- **one rope** (no energy; each rope is used once, and there are `k`), or
- **`d` units of energy**, from `E` in total.

You may choose per climb, without deciding in advance. A climb you cannot pay for stops you at the camp before it.

There are `t` treks. **For each, print the index of the farthest camp you can reach** (`n - 1` for the last).

Write `farthestCamp(h, k, E)` (in Python and C: `farthest_camp`). The total energy can reach `10^14`, beyond 32 bits.
