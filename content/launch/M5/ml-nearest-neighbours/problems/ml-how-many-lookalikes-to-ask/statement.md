Find the best `k` for a k-nearest-neighbour vote by testing each recorded plant against the **other** `n - 1` plants.

For plant $i$ and a number $k$:

1. Put the other plants in order of Euclidean distance to plant $i$. If two are equally far, the **smaller row index** comes first.
2. The first $k$ give one vote each to their own kind. The kind with the most votes is the guess; on equal votes the **smallest kind number** wins.

With $g_k(i)$ the guess and $c_i$ the true kind, the number of errors is

$$E_k = \#\{i : g_k(i) \ne c_i\}$$

**Write `best_crowd(X, kind, C, K)`.** `X` is an integer array of shape `(n, d)` with the measurements, and `kind` an integer array of length `n` with values from `0` to `C - 1`. **Return the best `k`** from 1 to `K`, the one with the smallest $E_k$ (the **smallest** such `k` if several are equal), **and an array** of length `K` with $E_1, E_2, \ldots, E_K$. Do not change the inputs.

Two plants may have exactly the same measurements. Counting the votes again from the start for each `k` is too slow.
