You start at position `0`; stones are at positions `1` to `n`, and the far bank is at position `n + 1`. **Find the smallest total balancing time needed to reach the far bank, or `-1` if you cannot reach it.**

- From position `p` you can jump to `p + 1`, `p + 2` or `p + 3`.
- **Two jumps in a row must never have the same length.** The first jump may have any of the three lengths.
- Stepping on stone `i` takes `t[i]` seconds. A stone with `t[i] = -1` is under water and can never be stepped on.
- The banks take no time. A jump cannot go past the far bank.

Write the function `cheapestCrossing(n, t)` (in Python and C: `cheapest_crossing`) that returns this value.
