A lab predicts the price of onions at a mandi from a few numbers of the day, such as rain and trucks. A junior engineer wrote the training loop by hand, and you review it.

For a row $x$ the model says $\hat{y} = x \cdot w + b$, where $w$ holds one weight per feature and $b$ is the bias, one number. This is what `train(X, y, w, b, lr, epochs, size)` **should** do:

- One epoch goes through the rows once, in the given order, in batches of `size` rows. The last batch holds what is left, so it may be shorter.
- For each batch of $m$ rows (its own $m$, also for a short one), take the mean squared error of that batch at the present $w$ and $b$:

$$L = \frac{1}{m} \sum_{i=1}^{m} (x_i \cdot w + b - y_i)^2$$

- Its gradient is $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i) \, x_i$ for $w$ and $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i)$ for $b$.
- Then change both together, once per batch: $w \leftarrow w - lr \cdot \nabla_w L$ and $b \leftarrow b - lr \cdot \nabla_b L$, where $lr$ is the learning rate.

Return the final `w` and `b`. `X` has shape `(n, d)`, `y` has shape `(n,)`, `w` has shape `(d,)`. Do not change the inputs.

**What people see.** With one batch and one epoch the answer is right. With more batches the price swings over the true value and back, wider each time, and even when a step has made the model fit every row, the next steps carry it away again.

The program runs. **Find what is wrong and repair `train`.** The rest of the program is right.
