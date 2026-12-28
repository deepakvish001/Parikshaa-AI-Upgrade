Real and fake prints are sorted into $K$ bins by the shade of their ink. For one workshop, $p_k$ is the share of the real prints in bin $k$ and $q_k$ the share of the fakes, so $p$ and $q$ each sum to 1.

An inspector sees only the bin. For each bin he names a number $d_k$ from 0 to 1, his belief that a print from it is real. His score is

$$V(d) = \sum_{k=1}^{K} \left( p_k \log d_k + q_k \log(1 - d_k) \right)$$

A term with a share of 0 counts as 0, whatever its logarithm is. We want the $d$ that makes $V$ **as large as possible**.

We also want one number for how different the two shares are. With $m_k = (p_k + q_k) / 2$,

$$J = \frac{1}{2}\sum_{k=1}^{K} p_k \log \frac{p_k}{m_k} + \frac{1}{2}\sum_{k=1}^{K} q_k \log \frac{q_k}{m_k}$$

where again a term with a share of 0 is 0. The distance is $\sqrt{J}$.

**Write `best_inspector(real, fake)`.** Both arrays have shape `(w, K)`: one row a workshop, holding **counts** of prints, not shares. The two rows of a workshop can have different totals. Return three arrays: the best $d$ of shape `(w, K)`, the value $V$ it reaches of shape `(w,)`, and the distance $\sqrt{J}$ of shape `(w,)`.

For a bin with no real and no fake print any $d_k$ is as good; return `0.5` there. `log` is the natural logarithm. Do not change the inputs.

The program around your function reads the cases and prints the results.
