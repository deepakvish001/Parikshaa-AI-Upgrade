Rebuild a lost linear SVM from its training rows and each row's **multiplier**, and say what kind each row is.

Day $i$ is a row $x_i$ with label $y_i$ (`1` rain, `-1` dry), multiplier $\alpha_i$ and limit $C_i$, $0 \le \alpha_i \le C_i$. The score is $f(x) = w \cdot x + b$, with

$$w = \sum_{i=1}^{n} \alpha_i\, y_i\, x_i$$

With the right $b$ every day obeys its condition:

- **idle**, $\alpha_i = 0$: then $y_i f(x_i) \ge 1$
- **free**, $0 < \alpha_i < C_i$: then $y_i f(x_i) = 1$
- **full**, $\alpha_i = C_i$: then $y_i f(x_i) \le 1$

Find $b$ like this. If there are free days, each gives one value of $b$; take the **mean** of these (they differ a little, because the numbers are rounded). If no day is free, the idle and full days leave a whole interval of possible $b$; take its **middle**.

Then give each day a kind: `0` idle, `1` free, `2` full with $y_i f(x_i) > 0$ (right side), `3` full with $y_i f(x_i) \le 0$ (wrong side).

**Write `rebuild_line(X, y, alpha, cap)`.** `X` has shape `(n, d)`; `y`, `alpha` (the $\alpha_i$) and `cap` (the $C_i$) have shape `(n,)`. **Return `w`, `b` and the integer array of kinds.** A multiplier below $10^{-7}$ counts as 0, and one above $C_i - 10^{-7}$ counts as $C_i$. Do not change the inputs.
