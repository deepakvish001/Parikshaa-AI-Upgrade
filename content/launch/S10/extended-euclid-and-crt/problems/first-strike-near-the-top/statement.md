Find the first jump after which the hand is near the top of the dial.

- A dial has marks `0` to `m − 1`, with `0` at the top.
- The hand starts on `0` and jumps `v` marks forward at every strike. After `k` strikes it is on `(k·v) mod m`.
- A mark `q` is **near the top** if it is at most `w` marks from `0`, either way round: `min(q, m − q) ≤ w`.

**Find the first strike `k ≥ 1` after which the hand is near the top, and the mark it is on then.**

Write the function `nearTop(m, v, w)` (in Python and C: `near_top`). There are several independent cases.
