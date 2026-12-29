Train a linear model $\hat{y} = x \cdot w + b$ with mini-batch gradient descent in a given row order.

For a batch $B$ the loss is half the mean squared miss:

$$L_B(w, b) = \frac{1}{2 |B|} \sum_{i \in B} (x_i \cdot w + b - y_i)^2$$

Start from $w = 0$, $b = 0$. In epoch $e$ take the rows in the order of row $e$ of `orders`, cut from its front into batches of `size` rows; **the last batch may be shorter** and is used like the others. For each batch:

$$w \leftarrow w - \eta \nabla_w L_B, \quad b \leftarrow b - \eta \frac{\partial L_B}{\partial b}$$

Both slopes use the values from before this update. $\eta$ is `lr`.

**Write `train_in_batches(X, y, orders, size, lr)`.** `X` has shape `(n, d)`, `y` `(n,)`, and `orders` is an integer array of shape `(E, n)` whose rows are orders of `0` to `n - 1`. If `size` is larger than `n`, all rows form one batch.

**Return `(losses, w, b)`:** `losses` holds, for each epoch, the loss over **all** `n` rows with the weights at the end of it; `w`, `b` are final. Do not change the inputs.

The surrounding program trains once per asked batch size, from the start, and prints the results.
