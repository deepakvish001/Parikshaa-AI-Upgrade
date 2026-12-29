**Write the function `nearest_tap(stalls, taps, reach)` that returns two arrays `(index, dist2)`** of shape `(m,)` with an integer dtype. For every stall, `index[i]` is the tap that is closest **among the taps that reach it**, and `dist2[i]` is the **squared** distance to it.

- Stall `i` stands at `stalls[i] = (x, y)` and tap `j` at `taps[j] = (x, y)`.
- Tap `j` reaches a stall only if their straight distance is **at most** `reach[j]`.
- If two such taps are equally close, take the smaller index (from 0). If no tap reaches the stall, both values are `-1`.

`stalls` has shape `(m, 2)`, `taps` `(n, 2)` and `reach` `(n,)`, all of dtype `int32`. Squared distances can reach `2 * 10^10`. Do not change the inputs.
