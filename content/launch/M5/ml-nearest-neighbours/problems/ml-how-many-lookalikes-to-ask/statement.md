A nursery names a plant by a vote among the `k` recorded plants most like it. Which `k` is good? The nursery tests its own `n` recorded plants, whose kinds are known: each plant in turn is taken out, and the **other** `n - 1` plants vote on it.

For plant $i$ and a number $k$:

1. Put the other plants in order of their Euclidean distance to plant $i$. If two are equally far, the **smaller row index** comes first.
2. The first $k$ of them give one vote each to their own kind. The kind with the most votes is the guess. If kinds have equally many votes, the **smallest kind number** wins.

With $g_k(i)$ the guess and $c_i$ the true kind, the number of errors is

$$E_k = \#\{i : g_k(i) \ne c_i\}$$

**Write `best_crowd(X, kind, C, K)`.** `X` is an integer array of shape `(n, d)` with the measurements, and `kind` an integer array of length `n` with values from `0` to `C - 1`. Return the best `k` from 1 to `K`, which is the one with the smallest $E_k$ (the **smallest** such `k` if several are equal), and an array of length `K` with $E_1, E_2, \ldots, E_K$. Do not change the inputs.

Two recorded plants may have exactly the same measurements. Counting the votes again from the start for each `k` is too slow.
