**Find the bug** in a function that reports the mean squared loss and the worst miss of a linear model.

The guess for row $i$ is

$$\hat{y}_i = \sum_{j} x_{ij} w_j + b$$

With $y_i$ the real value, `price_loss` should return two numbers:

$$\text{loss} = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2 \qquad \text{worst} = \max_i |\hat{y}_i - y_i|$$

A tester typed in weights that guess **every value exactly**. The report should say `0` and `0`, but shows a large loss. With a single row it is always right. On some real data the loss even comes out **smaller** than it should.

**Find what is wrong and repair `price_loss(x, w, b, truth)`.** `x` has shape `(n, k)`, `w` shape `(k, 1)`, `b` is a float and `truth` has shape `(n,)`. Return the loss and the worst miss. Do not change the inputs. The reading and printing around the function are correct.
