A village fair ground has `m` food stalls and `n` water taps. Stall `i` stands at `stalls[i] = (x, y)` and tap `j` at `taps[j] = (x, y)`. Tap `j` comes with a hose of length `reach[j]`: it can serve a stall only if the straight distance between them is **at most** `reach[j]`.

**Write the function `nearest_tap(stalls, taps, reach)` that returns two arrays `(index, dist2)`** of shape `(m,)` with an integer dtype. For every stall, `index[i]` is the tap that is closest **among the taps that reach it**, and `dist2[i]` is the **squared** distance to it. If two such taps are equally close, take the smaller index (taps are numbered from 0). If no tap reaches the stall, both values are `-1`.

`stalls` has shape `(m, 2)`, `taps` has shape `(n, 2)` and `reach` has shape `(n,)`. All three have dtype `int32`. Squared distances can reach `2 * 10^10`. Do not change the inputs.
