Compute attention whose score is not `exp` of a dot product but a plain dot product of two **positive** vectors, so running totals are enough. The function $\phi$ makes every number positive, one number at a time:

$$\phi(x) = x + 1 \ \text{for}\ x > 0, \qquad \phi(x) = e^{x} \ \text{for}\ x \le 0$$

Token $t$ hears itself and all tokens before it. But some tokens are padding: `heard[s] = 0` means that **nobody**, not even token $s$ itself, hears token $s$. With query $q_t$, keys $k_s$, values $v_s$ and $h_s$ for `heard[s]`, the output is

$$o_t = \frac{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s)) \, v_s}{\sum_{s \le t} h_s \, (\phi(q_t) \cdot \phi(k_s))}$$

When token $t$ has nobody to hear, its output is all zeros. A padding token still gets an output from the tokens it hears.

**Write `totals_attention(Q, K, V, heard)`.** `Q` and `K` have shape `(n, d)`, `V` has shape `(n, m)`, and `heard` is an integer array of `n` zeros and ones. **Return the outputs**, shape `(n, m)`. Add nothing to the denominator: it can be smaller than $10^{-17}$ and still be right. A table of `n` by `n` numbers does not fit in memory in the largest tests.
