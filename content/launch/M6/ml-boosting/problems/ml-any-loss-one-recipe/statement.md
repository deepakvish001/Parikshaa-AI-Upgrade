For one boosting round, compute every row's negative gradient and every leaf's best step, for five losses.

Row $i$ has true answer $y_i$ and present guess $F_i$; rows are already in leaves. With $d_i = y_i - F_i$ the loss of a row is:

- `squared`: $\frac{1}{2} d^2$
- `absolute`: $|d|$
- `pinball` with `p` percent: $\frac{p}{100} d$ when $d \ge 0$, and $(1 - \frac{p}{100}) \cdot (-d)$ when $d < 0$
- `huber` with $\delta$ = `p`: $\frac{1}{2} d^2$ when $|d| \le \delta$, and $\delta (|d| - \frac{\delta}{2})$ when larger
- `logistic`, $y$ is 0 or 1: $\log(1 + e^{F}) - y F$, natural log

**Write `one_round(kind, p, y, F, leaf, L)`. Return two float arrays.**

1. The **pull** of every row:

$$r_i = -\frac{\partial\, \text{loss}(y_i, F_i)}{\partial F_i}$$

At a corner (`absolute` and `pinball` with $d = 0$) the pull is 0.

2. The **step** $v$ of each leaf `0` to `L - 1`, added to $F$ for all its rows:

- `squared`, `absolute`, `pinball`: the $v$ that makes the leaf's total loss smallest with guesses $F_i + v$. When a whole stretch is equally good, take its **middle** for `absolute` and its **smallest** value for `pinball`.
- `huber`: with $m$ the best `absolute` step of the leaf, $v = m$ + the mean of $d_i - m$, each first cut to stay between $-\delta$ and $\delta$.
- `logistic`: with $q_i = \frac{1}{1 + e^{-F_i}}$,

$$v = \frac{\sum r_i}{\sum q_i (1 - q_i)}$$

and $v = 0$ when the lower sum is under $10^{-12}$.

A leaf without rows has step 0. `leaf` holds every row's leaf number, `L` is the number of leaves. Do not change the inputs.
