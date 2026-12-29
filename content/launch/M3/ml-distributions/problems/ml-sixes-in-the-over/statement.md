Return the chances of exactly and at least `k[i]` sixes in `n` balls.

Each ball is a six with chance $p$, independently. ($n!$ is $1 \cdot 2 \cdot 3 \cdots n$.) $K$ is the number of sixes:

$$P(K = j) = \frac{n!}{j! \, (n - j)!} \cdot p^j \cdot (1 - p)^{n - j}$$

($0! = 1$; $0^0$ counts as 1, so $p = 0$ surely gives 0 sixes and $p = 1$ surely $n$).

**Write `six_chances(n, p, k)`.** `n` is an integer, `p` a float from 0 to 1 (both possible), `k` a 1-D integer array of counts.

**Return two float arrays as long as `k`:**

- $P(K = k_i)$;
- $P(K \ge k_i)$, with `k[i]` counted.

A count larger than `n` has both chances 0. `n` can be in the thousands and answers must still be right. Do not change `k`.
