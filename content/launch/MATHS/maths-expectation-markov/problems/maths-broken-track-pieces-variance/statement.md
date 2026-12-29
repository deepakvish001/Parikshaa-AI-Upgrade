A tree has `n` stations joined by `n - 1` tracks. Station `i` stays open with probability `p[i]` percent, independently of the others. A track works only when **both** its stations are open. Open stations that can reach each other form one **piece**, and `X` is the number of pieces (`0` if every station is closed).

**Find the variance of `X` modulo `998244353`.**

- The **variance** says how much `X` moves around its average: `E[(X - E[X])^2]`, which is the same as `E[X^2] - E[X]^2`. `E[..]` is the average over all outcomes, weighted by probability.
- The variance is a fraction `a/b`; print `a * b^(-1)` modulo `998244353`, where `b^(-1)` gives `1` when multiplied by `b`.

Write the function `pieceVariance(n, p, parent)` (in Python and C: `piece_variance`).
