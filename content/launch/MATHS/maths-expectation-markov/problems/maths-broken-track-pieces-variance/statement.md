A small railway has `n` stations. `n - 1` tracks join them so that you can go from any station to any other (a tree). In the monsoon, station `i` stays open with probability `p[i]` percent, independently of the others. A track can be used only when **both** its stations are open.

Open stations that can reach each other form one **piece**. Let `X` be the number of pieces (`0` if every station is closed).

The **variance** of `X` says how much `X` moves around its average: it is `E[(X - E[X])^2]`, which is the same as `E[X^2] - E[X]^2`. Here `E[..]` means the average over all outcomes, each weighted by its probability.

**Find the variance of `X` modulo `998244353`.** The variance is a fraction `a/b`; print `a * b^(-1)` modulo `998244353`, where `b^(-1)` is the number that gives `1` when multiplied by `b`.

Write the function `pieceVariance(n, p, parent)` (in Python and C: `piece_variance`).
