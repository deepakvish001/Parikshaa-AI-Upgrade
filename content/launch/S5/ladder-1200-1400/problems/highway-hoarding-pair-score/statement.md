`n` hoardings stand along a highway. Hoarding `i` is at position `x[i]` metres (given in increasing order) and has brightness score `h[i]`, which can be **negative**.

Choose **two** hoardings `i < j` with `x[j] − x[i] ≤ k` (a gap of exactly `k` is allowed). The rating of the pair is

`h[i] + h[j] + (x[j] − x[i])`

**Print the largest rating over all allowed pairs.** If no two hoardings are within `k` metres, print `NO PAIR`.

For example, with `k = 5`, positions `1 3 4 8 10 15` and scores `4 −2 6 1 3 −1`, the best pair is at 1 and 4: `4 + 6 + 3 = 13`.

Write a function `bestPair(x, h, k)` (in Python and C: `best_pair`). There can be 35000 hoardings, and `k` can cover the whole highway, so checking every earlier hoarding for each one is too slow. A rating can be about `3 · 10^9`, so use 64-bit integers (`long long` in C++ and C, `long` in Java).
