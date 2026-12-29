Train logistic regression with mini-batches in a fixed visiting order. Each plot $i$ has `d` clues and $y_i = 1$ if the seeds came up, else $y_i = 0$. The base $b$ and weights give a score and a chance:

$$p_i = \frac{1}{1 + e^{-z_i}}, \quad z_i = b + w_1 x_{i1} + \dots + w_d x_{id}$$

- At the start $b$ and all weights are 0.
- There are `passes` passes. Every pass visits all plots once, in the order of the list `order`, but pass $e = 0, 1, 2, \dots$ begins `e * shift` places later in that list and goes round from its end to its beginning.
- The plots of a pass are cut into batches of `batch` plots. The last batch of a pass may be **shorter**. A batch never goes on into the next pass.
- For a batch $S$ with $|S|$ plots, all chances are worked out **first**. Then, with learning rate `rate` as $r$, all change together:

$$b^{\text{new}} = b - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i), \quad w_j^{\text{new}} = w_j - \frac{r}{|S|} \sum_{i \in S} (p_i - y_i) \, x_{ij}$$

- After each pass, the loss is the mean over **all** `n` plots of $\log(1 + e^{z_i}) - y_i z_i$, with $b$ and $w$ at that moment (natural logarithm).

**Write `train(X, y, order, batch, passes, shift, rate)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, and `order` holds each row number 0 to `n - 1` once. **Return three things:** an array with the loss after each pass, the last `b`, and the array of the last `d` weights. Do not change the inputs.
