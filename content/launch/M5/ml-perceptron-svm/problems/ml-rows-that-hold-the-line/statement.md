A weather office trained a rule that tells rain days (`1`) from dry days (`-1`). The file with the rule was lost. What is left is the table of days and, for every day, one number from the training: its **multiplier**.

Day $i$ is a row $x_i$ with label $y_i$, multiplier $\alpha_i$ and its own limit $C_i$, with $0 \le \alpha_i \le C_i$. The rule gives a day the score $f(x) = w \cdot x + b$, and the weights are

$$w = \sum_{i=1}^{n} \alpha_i\, y_i\, x_i$$

The training was finished, so with the right $b$ every day obeys the condition of its own type:

- **idle**, $\alpha_i = 0$: then $y_i f(x_i) \ge 1$
- **free**, $0 < \alpha_i < C_i$: then $y_i f(x_i) = 1$
- **full**, $\alpha_i = C_i$: then $y_i f(x_i) \le 1$

Find $b$ like this. If there are free days, each of them gives one value of $b$; take the **mean** of these values (they differ a little, because the file holds rounded numbers). If no day is free, the idle and full days together leave a whole interval of possible $b$; take its **middle**.

Then give each day a kind: `0` idle, `1` free, `2` full with $y_i f(x_i) > 0$ (on the right side), `3` full with $y_i f(x_i) \le 0$ (on the wrong side).

**Write `rebuild_line(X, y, alpha, cap)`.** `X` has shape `(n, d)`; `y`, `alpha` (the $\alpha_i$) and `cap` (the $C_i$) have shape `(n,)`. Return `w`, `b` and the integer array of kinds. A multiplier below $10^{-7}$ counts as 0, and one above $C_i - 10^{-7}$ counts as $C_i$. Do not change the inputs.
