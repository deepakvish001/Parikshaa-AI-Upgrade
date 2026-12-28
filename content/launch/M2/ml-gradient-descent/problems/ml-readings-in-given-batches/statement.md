A village water tank sends readings: a few inputs, such as pump hours and houses served, and the fall of the water level. A linear model $\hat{y} = x \cdot w + b$ shall learn the fall. Instead of looking at all rows before each update, it looks at a small batch of rows.

For a set $B$ of rows the loss is half the mean squared miss:

$$L_B(w, b) = \frac{1}{2 |B|} \sum_{i \in B} (x_i \cdot w + b - y_i)^2$$

Training starts from $w = 0$, $b = 0$ and runs in epochs. In epoch $e$ the rows are taken in the order given by row $e$ of `orders`. This order is cut from its front into batches of `size` rows; **the last batch may be shorter**, and it is used like the others. For each batch, in turn:

$$w \leftarrow w - \eta \nabla_w L_B, \quad b \leftarrow b - \eta \frac{\partial L_B}{\partial b}$$

Both slopes are taken at the values from before this update. $\eta$ is `lr`.

**Write `train_in_batches(X, y, orders, size, lr)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, and `orders` is an integer array of shape `(E, n)` whose rows are orders of the row numbers `0` to `n - 1`. If `size` is larger than `n`, all rows form one batch. Return `(losses, w, b)`: `losses` holds, for each epoch, the loss over **all** `n` rows with the weights at the end of that epoch; `w` and `b` are the final values. Do not change the inputs.

The program around your function trains the same data once for each asked batch size, always from the start, and prints the results.
