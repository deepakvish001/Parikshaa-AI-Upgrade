A temple clock has a round dial with `m` marks, numbered `0` to `m − 1`. Mark `0` is at the top. The hand starts on mark `0`, and at every strike of the bell it jumps `v` marks forward. After `k` strikes it is on mark `(k·v) mod m`.

A mark `q` is **near the top** if it is at most `w` marks away from mark `0`, counting either way round: `min(q, m − q) ≤ w`.

**Find the first strike `k ≥ 1` after which the hand is near the top, and the mark it is on then.**

Write the function `nearTop(m, v, w)` (in Python and C: `near_top`). There are several independent cases.
