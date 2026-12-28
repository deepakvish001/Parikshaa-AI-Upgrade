Before a long training, careful people do a quick test: they train on **one small batch**, again and again. A healthy training loop learns those few rows by heart and the loss falls almost to zero. If it does not, something is wrong with the slope, the rate or the data, and a longer training will not help.

The model is one neuron without a curve: $\hat{y} = Xw + b$. All of `w` and `b` start at 0. The loss is the mean squared miss, and one step moves `w` and `b` **together**, with slopes taken at the old values:

$$L = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2$$

$$w \leftarrow w - \text{rate} \cdot \frac{2}{n} X^\top (\hat{y} - y), \quad b \leftarrow b - \text{rate} \cdot \frac{2}{n} \sum_{i} (\hat{y}_i - y_i)$$

**Write `learn_by_heart(x, y, rate, bar, most)`.** `x` has shape `(n, d)` and `y` has shape `(n,)`. Look at the loss after 0 steps, after 1 step, and so on, and stop at the first of these that is true:

1. the loss is at most `bar`: the word is `learned`;
2. the loss is above `1000000`: the word is `blown`;
3. `most` steps are done: the word is `stuck`.

Return `(word, steps, loss)`: the word, the number of steps done and the loss at that moment. Do not change the inputs.
