A farm office improves its yield guesses in rounds. Row $i$ has the true answer $y_i$ and the present guess $F_i$. A small tree has already put every row into a leaf. What the office must do next depends on how it counts a mistake. With $d_i = y_i - F_i$, the loss of one row is:

- `squared`: $\frac{1}{2} d^2$
- `absolute`: $|d|$
- `pinball` with `p` percent: $\frac{p}{100} d$ when $d \ge 0$, and $(1 - \frac{p}{100}) \cdot (-d)$ when $d < 0$
- `huber` with $\delta$ = `p`: $\frac{1}{2} d^2$ when $|d| \le \delta$, and $\delta (|d| - \frac{\delta}{2})$ when it is larger
- `logistic`, where $y$ is 0 or 1: $\log(1 + e^{F}) - y F$, with $\log$ the natural one

**Write `one_round(kind, p, y, F, leaf, L)`.** Return two float arrays.

1. The **pull** of every row: minus the slope of its loss with respect to $F$.

$$r_i = -\frac{\partial\, \text{loss}(y_i, F_i)}{\partial F_i}$$

At a corner of the loss (`absolute` and `pinball` with $d = 0$) the pull is 0.

2. The **step** $v$ of each leaf `0` to `L - 1`, the number added to $F$ for all its rows:

- `squared`, `absolute`, `pinball`: the $v$ that makes the total loss of the leaf's rows the smallest when their guesses become $F_i + v$. When a whole stretch of values is equally good, take the **middle** of the stretch for `absolute` and its **smallest** value for `pinball`.
- `huber`: with $m$ the best `absolute` step of the leaf, $v = m$ + the mean of $d_i - m$, each first cut to stay between $-\delta$ and $\delta$.
- `logistic`: with $q_i = \frac{1}{1 + e^{-F_i}}$,

$$v = \frac{\sum r_i}{\sum q_i (1 - q_i)}$$

and $v = 0$ when the lower sum is under $10^{-12}$.

A leaf without rows has step 0. `leaf` holds the leaf number of every row and `L` is the number of leaves. Do not change the inputs. The program around your function reads the cases and prints the results.
