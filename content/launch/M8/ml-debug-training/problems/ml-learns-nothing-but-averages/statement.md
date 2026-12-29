**Find the bug** in a mini-batch training loop for a linear model with `k` outputs.

Row $i$ (from 0) has features $x_i$, row $i$ of `X` `(n, d)`, and true answers $y_i$, row $i$ of `Y` `(n, k)`. The model is $\hat{y} = xW + b$, with $W$ `(d, k)` and $b$ `(k,)`.

**`train(X, Y, W, b, lr, size, orders)` should** work like this. `orders` has one row per epoch: the row numbers 0 to n − 1 in the order that epoch visits them. They always refer to the rows as given. In each epoch:

- Go through the rows in that order, `size` at a time. The last batch holds what is left.
- For each batch of $m$ rows (its own $m$), take errors $e_i = x_i W + b - y_i$ and change both together, with learning rate $lr$:

$$W \leftarrow W - lr \cdot \frac{2}{m} \sum_{i} x_i^\top e_i \qquad b \leftarrow b - lr \cdot \frac{2}{m} \sum_{i} e_i$$

- After the last batch, note the loss over all $n$ rows at the present $W$, $b$:

$$L = \frac{1}{n} \sum_{i=0}^{n-1} \|x_i W + b - y_i\|^2$$

Return the final `W`, `b` and the noted losses. Do not change the inputs.

**What people see.** The loss falls a little and then stays high, however long the training. A 2 km ride and a 12 km ride get nearly the same guess, close to the average. The data is fine: another program learns it well.

**Find what is wrong and repair `train`.**
