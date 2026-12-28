For an answer, the **log-ratio** is its log-probability under the model being tuned minus that under the frozen old model. A help desk has two kinds of feedback, and one loss for each.

**Way 1: pairs.** Pair $i$ has the log-ratio $g_i$ of the picked answer and $b_i$ of the other. The gap $g_i - b_i$ should reach a target, and not run past it:

$$l_i = \left( g_i - b_i - \frac{1}{2\tau} \right)^2$$

**Way 2: single answers.** Answer $j$ has the log-ratio $u_j$ and a thumb: 1 for up, 0 for down. A zero mark $z$ comes from `other`, the log-ratios of some unrelated answers:

$$z = \max(0, \text{mean}(\text{other}))$$

With $\sigma(x) = 1 / (1 + \exp(-x))$ the losses for a thumb up and for a thumb down are

$$l_j = \lambda \cdot (1 - \sigma(\beta (u_j - z))), \quad l_j = 1 - \sigma(\beta (z - u_j))$$

Let `ups` and `downs` be the counts of the two thumbs. The weight of an up is $\lambda = c \cdot \text{downs} / \text{ups}$. If one of the counts is 0, then $\lambda = 1$.

**Write `two_ways(good, bad, tau, ratio, thumb, other, beta, c)`** and return four things:

1. the mean of $l_i$ over the pairs,
2. for every pair the slope $\frac{\partial l_i}{\partial g_i}$,
3. the mean of $l_j$ over all single answers (divide by their count, not by the weights),
4. for every single answer the slope $\frac{\partial l_j}{\partial u_j}$, with $z$ and $\lambda$ held fixed.

A slope is that of the item's own loss, not of the mean. Do not change the inputs.
