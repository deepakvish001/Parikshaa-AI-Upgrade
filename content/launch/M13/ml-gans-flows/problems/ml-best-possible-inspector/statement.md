For binned real and fake prints, find the best possible discriminator, the score it reaches and the distance between the two distributions.

**Write `best_inspector(real, fake)`.** Both arrays have shape `(w, K)`: one row per workshop, holding **counts** of prints in `K` bins, not shares. The two rows may have different totals. For one workshop, $p_k$ and $q_k$ are the shares of real and fake prints in bin $k$.

For each bin an inspector names $d_k$, from 0 to 1, his belief that a print from it is real. His score is

$$V(d) = \sum_{k=1}^{K} \left( p_k \log d_k + q_k \log(1 - d_k) \right)$$

A term with share 0, whatever its log, counts as 0. Find the $d$ that makes $V$ **as large as possible**.

With $m_k = (p_k + q_k) / 2$:

$$J = \frac{1}{2}\sum_{k=1}^{K} p_k \log \frac{p_k}{m_k} + \frac{1}{2}\sum_{k=1}^{K} q_k \log \frac{q_k}{m_k}$$

Again a term with share 0 is 0. The distance is $\sqrt{J}$. `log` is natural.

**Return three arrays:** the best $d$ `(w, K)`, the value $V$ it reaches `(w,)`, and $\sqrt{J}$ `(w,)`. For a bin with no real and no fake print return `0.5`. Do not change the inputs.
