A lab trains a small model that guesses tomorrow's onion price in `n` markets. Each market has `k` numbers (rain, trucks, stock). The guess for market $i$ is

$$\hat{y}_i = \sum_{j} x_{ij} w_j + b$$

Here $x_{ij}$ is number $j$ of market $i$, $w_j$ is the weight of number $j$ and $b$ is a fixed add-on. With $y_i$ as the real price, `price_loss` should return two numbers:

$$\text{loss} = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2 \qquad \text{worst} = \max_i |\hat{y}_i - y_i|$$

A tester typed in weights that guess **every price exactly**. The report should say `0` and `0`, but it shows a large loss. With a single market the report is always right. On some real data the loss even comes out **smaller** than it should.

The program runs without an error. **Find what is wrong and repair `price_loss(x, w, b, truth)`.** `x` has shape `(n, k)`, `w` has shape `(k, 1)`, `b` is a float and `truth` has shape `(n,)`. Return the loss and the worst miss. Do not change the inputs. The reading and printing around the function are correct.
