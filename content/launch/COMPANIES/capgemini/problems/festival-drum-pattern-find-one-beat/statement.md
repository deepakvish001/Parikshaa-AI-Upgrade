A dhol group builds its rhythm in levels. Each beat is a number, the drum that is hit.

- The pattern of level `1` is the single beat `1`.
- The pattern of level `k > 1` is: the pattern of level `k - 1`, then one beat on drum `k`, then the pattern of level `k - 1` **again, but without its first beat**.

So the patterns are `1`, then `1 2`, then `1 2 3 2`, then `1 2 3 2 4 2 3 2`. The pattern of level `k` has `2^(k-1)` beats.

**For each of `t` questions `k`, `m`, find the drum of the `m`-th beat (counting from 1) in the pattern of level `k`.**

Write the function `beat(k, m)` that returns that drum number.
