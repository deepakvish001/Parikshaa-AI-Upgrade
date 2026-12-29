For each wished share `p`, find the smallest number of singular layers that reaches it.

`A` has `m` rows and `n` columns. Its **singular values** are $s_1 \ge s_2 \ge \dots$, $\min(m, n)$ of them; layer $i$ brings the **light** $s_i^2$. The share after the first $k$ layers is

$$\text{share}(k) = \frac{s_1^2 + \dots + s_k^2}{s_1^2 + s_2^2 + \dots + s_{\min(m, n)}^2}$$

with $\text{share}(0) = 0$. Each wish $p$ is from 0 to 1. **Find the smallest $k$ whose share reaches $p$.**

Computers round, so a share **reaches** $p$ when $\text{share}(k) \ge p - 10^{-9}$. In the tests a share is either equal to a wish up to $10^{-12}$ or at least $10^{-8}$ away from it.

**Write `layers_needed(A, wishes)`.** `A` is an `(m, n)` float array and `wishes` a 1-D float array in any order.

**Return two arrays as long as `wishes`:** the whole numbers $k$, and the shares $\text{share}(k)$.

If every number in `A` is 0, every $k$ is 0 and every share counts as 1.
