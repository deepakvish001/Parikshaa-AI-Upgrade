Find the smallest number of clips that would prove the new model better with enough power.

**Write `clips_needed(p, q, alpha, want, cap)`.** Both models hear the same `n` clips, independently: with chance `p` only the new is right, with chance `q` only the old, else both right or both wrong.

Let $b$ = clips where only the new is right, $c$ = only the old, $d = b + c$, and $X$ = heads in $d$ fair coin throws:

$$\text{pvalue} = \min(1,\ 2 \cdot P(X \ge \max(b, c)))$$

(1 when $d = 0$). The new model is **proved** better when $b > c$ and pvalue is at most `alpha`.

$$\text{power}(n) = P(\text{the new model is proved better with } n \text{ clips})$$

**Return the smallest `n` from 1 to `cap` with $\text{power}(n) \ge$ `want`, and the power there.** If none, return `-1` and the power at `cap`. The power must be exact, not an estimate.
