**Find the bug** in a mini-batch training loop for a linear model whose steps keep growing.

For a row $x$ the model says $\hat{y} = x \cdot w + b$.

**`train(X, y, w, b, lr, epochs, size)` should:**

- in each epoch go through the rows once, in the given order, in batches of `size` rows (the last may be shorter);
- for each batch of $m$ rows (its own $m$), take the mean squared error at the present $w$ and $b$:

$$L = \frac{1}{m} \sum_{i=1}^{m} (x_i \cdot w + b - y_i)^2$$

- its gradient is $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i) \, x_i$ for $w$ and $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i)$ for $b$;
- change both together, once per batch: $w \leftarrow w - lr \cdot \nabla_w L$ and $b \leftarrow b - lr \cdot \nabla_b L$.

Return the final `w` and `b`. `X` has shape `(n, d)`, `y` `(n,)`, `w` `(d,)`. Do not change the inputs.

**What people see.** With one batch and one epoch the answer is right. With more batches the guess swings over the true value and back, wider each time, and even after a step that fits every row, the next steps carry it away again.

**Find what is wrong and repair `train`.** The rest of the program is right.
