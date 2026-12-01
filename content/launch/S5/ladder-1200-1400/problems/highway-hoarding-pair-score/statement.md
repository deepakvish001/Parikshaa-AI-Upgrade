Along the Pune–Nashik highway there are `n` hoardings. Hoarding `i` stands `x[i]` metres from the toll plaza (the positions are given in increasing order), and its lights have a brightness score `h[i]`. A dim, old hoarding can have a **negative** score.

An ad agency wants to rent **two** hoardings `i < j` for one campaign. The two must be close enough for a driver to see both in one stretch: `x[j] − x[i] ≤ k`. A gap of exactly `k` metres is allowed. The agency rates a pair by

`h[i] + h[j] + (x[j] − x[i])`

because a longer stretch between the two keeps the brand on the driver's mind for longer.

**Print the largest rating over all allowed pairs.** If no two hoardings are within `k` metres of each other, print `NO PAIR`.

For example, with `k = 5`, positions `1 3 4 8 10 15` and scores `4 −2 6 1 3 −1`, the best pair is the hoardings at 1 and 4: `4 + 6 + 3 = 13`.

Write a function `bestPair(x, h, k)` (in Python and C: `best_pair`). There can be 35000 hoardings, and `k` can cover the whole highway, so checking every earlier hoarding for each hoarding is too slow. A rating can be about `3 · 10^9`, so use 64-bit integers (`long long` in C++ and C, `long` in Java).
