Nobody has labelled these drone photos. So every photo is changed twice, for example cropped once and darkened once. The two results are **views** of one field. A model turns each view into a row of `D` numbers and learns one rule: the two views of a field should point the same way, and all other views should point elsewhere.

The table `x` has `n` rows, one for each view. The rows are shuffled. `mate[i]` is the row of the other view of the same field, so `mate[mate[i]] == i` and `mate[i] != i`.

Make every row unit length, $z_i = x_i / \|x_i\|$. With a temperature `T` the loss of view `i` is

$$\ell_i = -\log \frac{e^{z_i \cdot z_{\text{mate}(i)} / T}}{\sum_{j \ne i} e^{z_i \cdot z_j / T}}$$

The sum runs over all rows except `i` itself; the partner is in it. The log is the natural one. The loss of the batch is the mean, $L = \frac{1}{n} \sum_i \ell_i$.

To train, one needs to know how `L` changes when a number of `x` changes: the **gradient** $\partial L / \partial x$, a table of the same shape as `x`. It is taken with respect to the **raw** rows, before they are made unit length. A row appears in the loss in several places: it looks at others, and others look at it.

**Write `pull_and_push(x, mate, T)`.** `x` is a float array of shape `(n, D)`, `mate` an integer array of shape `(n,)`. Return the loss and the gradient, shape `(n, D)`. Work the gradient out by hand; trying tiny changes one by one is too slow and not exact enough. `T` can be as small as 0.001, so take care with the exponential. Do not change the inputs.
