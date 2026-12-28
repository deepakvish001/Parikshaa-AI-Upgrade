A lab guesses `k` things about an auto ride, such as its minutes and its fare, from `d` numbers known at the start. A junior engineer wrote the training loop, and you review it.

Ride number $i$ (from 0) has the features $x_i$, row $i$ of `X` with shape `(n, d)`, and the true answers $y_i$, row $i$ of `Y` with shape `(n, k)`. The model says $\hat{y} = xW + b$, with $W$ of shape `(d, k)` and $b$ of shape `(k,)`.

This is what `train(X, Y, W, b, lr, size, orders)` **should** do. `orders` has one row for each epoch: the ride numbers 0 to n − 1 in the order in which that epoch visits them. They are always the numbers of the rides as given. In each epoch:

- Go through the rides in that epoch's order, `size` rides at a time. The last batch holds what is left.
- For each batch of $m$ rides (its own $m$), work out the errors $e_i = x_i W + b - y_i$ and then change both together, where $lr$ is the learning rate:

$$W \leftarrow W - lr \cdot \frac{2}{m} \sum_{i} x_i^\top e_i \qquad b \leftarrow b - lr \cdot \frac{2}{m} \sum_{i} e_i$$

- After the last batch of the epoch, note the loss over all $n$ rides at the present $W$ and $b$:

$$L = \frac{1}{n} \sum_{i=0}^{n-1} \|x_i W + b - y_i\|^2$$

Return the final `W`, the final `b` and the list of noted losses. Do not change the inputs.

**What people see.** The loss falls a little and then stays high, however long the training is. A 2 km ride and a 12 km ride get nearly the same guess, close to the average of all rides. The data is fine: another team's program learns it well.

The program runs. **Find what is wrong and repair `train`.**
