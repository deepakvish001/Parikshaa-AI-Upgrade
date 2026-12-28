In a practice session a batter faces $n$ balls. Each ball becomes a six with chance $p$, and no ball changes the chance of another. Let $K$ be the number of sixes in the session.

One fixed order with $j$ sixes and $n - j$ other balls has chance $p^j (1 - p)^{n - j}$. There are $\frac{n!}{j! \, (n - j)!}$ such orders, where $n!$ is $1 \cdot 2 \cdot 3 \cdots n$ and $0! = 1$. So

$$P(K = j) = \frac{n!}{j! \, (n - j)!} \cdot p^j \cdot (1 - p)^{n - j}$$

Here $0^0$ counts as 1: with $p = 0$ there are surely 0 sixes, and with $p = 1$ there are surely $n$.

**Write `six_chances(n, p, k)`.** `n` is an integer, `p` a float from 0 to 1 (both possible), and `k` a 1-D integer array of counts we ask about. Return two float arrays as long as `k`:

- the chance of **exactly** `k[i]` sixes, $P(K = k_i)$;
- the chance of **at least** `k[i]` sixes, $P(K \ge k_i)$, with `k[i]` itself counted.

A count larger than `n` cannot happen: both chances are 0. `n` can be in the thousands, and the answers must still be right. Do not change `k`.
