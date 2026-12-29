Compute the contrastive loss between two views of each sample, and its gradient by hand.

`x` has `n` shuffled rows, one per view. `mate[i]` is the row of the other view of the same sample (`mate[mate[i]] == i`, `mate[i] != i`). With $z_i = x_i / \|x_i\|$ and temperature `T`:

$$\ell_i = -\log \frac{e^{z_i \cdot z_{\text{mate}(i)} / T}}{\sum_{j \ne i} e^{z_i \cdot z_j / T}}$$

The sum is over all rows except `i` (the partner included). Natural log. $L = \frac{1}{n} \sum_i \ell_i$.

The **gradient** $\partial L / \partial x$ has the shape of `x` and is with respect to the **raw** rows, before normalising. A row appears in several places: it looks at others and others look at it.

**Write `pull_and_push(x, mate, T)`.** `x` is a float array `(n, D)`, `mate` integers `(n,)`. Return the loss and the gradient `(n, D)`. Work it out by hand; numerical differences are too slow and not exact enough. `T` can be as small as 0.001, so take care with the exponential. Do not change the inputs.
