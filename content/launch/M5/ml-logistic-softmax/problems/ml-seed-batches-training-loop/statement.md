A farm school sowed `n` small plots and noted `d` clues $x_{i1}, \dots, x_{id}$ for each plot $i$, such as depth and water, and whether the seeds came up ($y_i = 1$) or not ($y_i = 0$). A small computer in the field learns a base $b$ and weights $w_1, \dots, w_d$. They give each plot a score $z_i$ and from it the chance $p_i$ of coming up:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

It cannot hold all plots at once, so it learns from a few plots at a time. The rules are:

- At the start $b$ and all weights are 0.
- There are `passes` passes. Every pass visits all plots once, in the order of the list `order`, but pass $e = 0, 1, 2, \dots$ begins `e * shift` places later in that list and goes round from its end to its beginning.
- The plots of a pass are cut into batches of `batch` plots. The last batch of a pass may be **shorter**. A batch never goes on into the next pass.
- For a batch $S$ with $|S|$ plots, all chances are worked out **first**. Then $b$ and all weights are changed together:

$$b^{\text{new}} = b - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i), \quad w_j^{\text{new}} = w_j - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i) \, x_{ij}$$

where $r$ is the learning rate `rate`.

- After each pass, the loss is the mean over **all** `n` plots of $\log(1 + e^{z_i}) - y_i z_i$, with the values $b$ and $w$ at that moment (natural logarithm).

**Write `train(X, y, order, batch, passes, shift, rate)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, and `order` holds each of the row numbers 0 to `n - 1` once. Return three things: an array with the loss after each pass, the last `b`, and the array of the last `d` weights. Do not change the inputs.

The program around your function reads the cases and prints the results.
