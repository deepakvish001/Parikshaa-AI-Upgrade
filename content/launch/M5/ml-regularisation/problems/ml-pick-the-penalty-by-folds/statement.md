Choose a ridge penalty with `K`-fold cross-validation and the one-standard-error rule.

Every row belongs to one of `K` **folds**. For penalty $\lambda$ and fold $k$, learn from all rows **outside** fold $k$: find base $b$ and weights $w$ that make this smallest (the base pays no penalty):

$$\sum_{i \text{ not in } k} (y_i - b - x_i \cdot w)^2 + \lambda \|w\|^2$$

Here $x_i$ is row $i$, $y_i$ its target, and $\|w\|^2$ the sum of squared weights. $E_k$ is the mean squared miss of this model on the rows **of** fold $k$. $M(\lambda)$ is the plain mean of the `K` numbers, and the **standard error** is

$$S(\lambda) = \frac{1}{\sqrt{K}} \sqrt{\frac{1}{K - 1} \sum_{k=1}^{K} (E_k - M(\lambda))^2}$$

1. The **best** penalty has the smallest mean. Among all whose mean is at most `0.000001` above the smallest, take the **largest** penalty.
2. The **chosen** penalty is the largest one with $M(\lambda) \le M(\text{best}) + S(\text{best}) + 0.000001$.

**Write `pick_penalty(X, y, fold, lams)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `fold` holds each row's fold number from 1 to `K`, `lams` holds `L` different penalties in **any** order. **Return an array of shape `(L,)`** with the means in the order of `lams`, **then the best penalty, its standard error, and the chosen penalty**. Do not change the inputs.
