Score how lonely every stall is **compared with its own neighbours**. $\text{dist}(a, b)$ is the straight distance.

1. $r(a)$ is the distance from $a$ to its `k`-th nearest **other** stall. Stalls at the same place count one by one.
2. $N(a)$ is **all** other stalls at distance at most $r(a)$; with equal distances there can be more than `k`.
3. The room of $a$ averages over its neighbours, where a neighbour $b$ is never taken as nearer than $r(b)$:

$$m(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \max(r(b), \text{dist}(a, b))$$

If this is `0` (a pile of stalls at one place), use `0.5` for $m(a)$.

4. The score:

$$\text{score}(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \frac{m(a)}{m(b)}$$

About 1 is normal; far above 1 is lonely.

**Write `lonely_scores(X, k)`.** `X` is an integer array of shape `(n, d)`, one stall a row. **Return a 1-D float array** with every stall's score. Do not change `X`.
