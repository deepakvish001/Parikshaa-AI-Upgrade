A tailor prints a pattern on dark cloth, one layer of light dye after another. The pattern is a table `A` with `m` rows and `n` columns. Its layers come from its **singular values** $s_1 \ge s_2 \ge \dots$, the stretches of the table: there are $\min(m, n)$ of them, and layer $i$ brings the **light** $s_i^2$. The strongest layer is always printed first.

The share of light after the first $k$ layers is

$$\text{share}(k) = \frac{s_1^2 + \dots + s_k^2}{s_1^2 + s_2^2 + \dots + s_{\min(m, n)}^2}$$

with $\text{share}(0) = 0$. Each customer names a wish $p$ from 0 to 1. **For every wish find the smallest $k$ whose share reaches $p$.**

Computers round, so a share **reaches** $p$ when $\text{share}(k) \ge p - 10^{-9}$. In the tests a share is either equal to a wish up to $10^{-12}$ or at least $10^{-8}$ away from it.

**Write `layers_needed(A, wishes)`.** `A` is an `(m, n)` float array and `wishes` a 1-D float array in any order. Return two arrays as long as `wishes`: the whole numbers $k$, and the shares $\text{share}(k)$. If every number in `A` is 0, no layer is needed: every $k$ is 0, and every share counts as 1.
