Fifty metres from the next tea stall is far in a packed bazaar and very near on a highway. So a stall is **lonely** only compared with its own neighbours. Let $\text{dist}(a, b)$ be the straight distance between two stalls.

1. $r(a)$ is the distance from stall $a$ to its `k`-th nearest **other** stall. Stalls at the same place count one by one.
2. The neighbours $N(a)$ are **all** other stalls at distance at most $r(a)$. With equal distances there can be more than `k`.
3. The room of $a$ is an average over its neighbours, where a neighbour $b$ is never taken as nearer than $r(b)$:

$$m(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \max(r(b), \text{dist}(a, b))$$

If this average is `0` (a pile of stalls at one place), use `0.5` for $m(a)$ instead.

4. The score compares the room of $a$ with the room of each neighbour:

$$\text{score}(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \frac{m(a)}{m(b)}$$

About 1 is normal; a score far above 1 is lonely.

**Write `lonely_scores(X, k)`.** `X` is an integer array of shape `(n, d)`, one stall a row. Return a 1-D float array with the score of every stall. Do not change `X`.

The program around your function reads the cases and prints the results.
