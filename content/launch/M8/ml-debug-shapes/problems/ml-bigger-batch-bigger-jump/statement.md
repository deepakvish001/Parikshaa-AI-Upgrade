A small linear model learns how many minutes late a train will be. It guesses $\hat{y} = x \cdot w + b$, where $x$ holds the `k` numbers of a train, $w$ the `k` weights and $b$ the bias. All weights and the bias start at 0.

`one_pass` goes once over the `n` rows, **in the given order**, in batches of `size` rows. The last batch holds the rows that are left, so it may be shorter. For a batch with $m$ rows the loss is

$$L = \frac{1}{m} \sum_{i} (\hat{y}_i - y_i)^2$$

where the sum is over the rows of this batch and $y_i$ is the real delay. After each batch both parameters take one plain step with the learning rate $\eta$ (`lr`), using the gradients at the values from **before** this step:

$$w \leftarrow w - \eta \frac{\partial L}{\partial w} \qquad b \leftarrow b - \eta \frac{\partial L}{\partial b}$$

With batches of 1 row the training is fine. With batches of 32 and the same `lr` the weights fly off. Somebody also wrote every row of a batch twice: the loss stayed the same, but the step came out twice as long.

The program runs without an error. **Find what is wrong and repair `one_pass(x, y, size, lr)`.** `x` has shape `(n, k)` and `y` has shape `(n,)`. Return the final weights, shape `(k,)`, and the final bias. Do not change the inputs. The reading and printing around the function are correct.
