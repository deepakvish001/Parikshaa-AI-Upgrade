**Find the bug** in one pass of mini-batch gradient descent for a linear model.

The model guesses $\hat{y} = x \cdot w + b$, where $x$ holds `k` numbers, $w$ the `k` weights and $b$ the bias. All start at 0.

`one_pass` goes once over the `n` rows, **in the given order**, in batches of `size` rows. The last batch may be shorter. For a batch with $m$ rows the loss is

$$L = \frac{1}{m} \sum_{i} (\hat{y}_i - y_i)^2$$

over the rows of this batch. After each batch both parameters take one step with learning rate $\eta$ (`lr`), using gradients at the values from **before** this step:

$$w \leftarrow w - \eta \frac{\partial L}{\partial w} \qquad b \leftarrow b - \eta \frac{\partial L}{\partial b}$$

With batches of 1 row training is fine. With batches of 32 and the same `lr` the weights fly off. Writing every row of a batch twice kept the loss the same, but the step came out twice as long.

**Find what is wrong and repair `one_pass(x, y, size, lr)`.** `x` has shape `(n, k)` and `y` shape `(n,)`. Return the final weights, shape `(k,)`, and the final bias. Do not change the inputs. The reading and printing around the function are correct.
