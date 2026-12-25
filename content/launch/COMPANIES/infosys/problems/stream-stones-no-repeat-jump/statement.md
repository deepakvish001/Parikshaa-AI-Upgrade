A porter has to cross a stream on stepping stones. He starts on the near bank, at position `0`. The stones are at positions `1` to `n`, and the far bank is at position `n + 1`.

From position `p` he can jump to `p + 1`, `p + 2` or `p + 3`. His load swings, so **two jumps in a row must never have the same length**. The first jump may have any of the three lengths.

Stepping on stone `i` takes `t[i]` seconds to balance. A stone with `t[i] = -1` is under water, and he can never step on it. The banks take no time. A jump cannot go past the far bank.

**Find the smallest total balancing time needed to reach the far bank, or `-1` if he cannot reach it.**

Write the function `cheapestCrossing(n, t)` (in Python and C: `cheapest_crossing`) that returns this value.
