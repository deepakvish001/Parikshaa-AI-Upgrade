A speech group has an old and a new model for Maithili. Both will hear the **same** `n` clips. On a single clip, independent of the others:

- with chance `p` only the new model is right,
- with chance `q` only the old model is right,
- otherwise both are right or both are wrong.

Let $b$ be the number of clips where only the new model is right, $c$ the number where only the old one is, and $d = b + c$. The report will use this test. Let $X$ be the number of heads in $d$ throws of a fair coin; then

$$\text{pvalue} = \min(1,\ 2 \cdot P(X \ge \max(b, c)))$$

(it is 1 when $d = 0$). The new model is **proved** better when $b > c$ and the pvalue is at most `alpha`.

$$\text{power}(n) = P(\text{the new model is proved better with } n \text{ clips})$$

**Write `clips_needed(p, q, alpha, want, cap)`.** Return the smallest `n` from 1 to `cap` with $\text{power}(n) \ge$ `want`, and the power at this `n`. If there is none, return `-1` and the power at `cap`.

The power must be the exact value of the formula, not an estimate.
