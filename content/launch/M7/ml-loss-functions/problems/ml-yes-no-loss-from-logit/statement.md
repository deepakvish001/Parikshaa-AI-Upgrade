Compute the binary cross-entropy loss straight from logits, with a weight on the positive rows.

**Write `yes_no_bill(logit, label, yes_weight)`.**

- `logit`: float array of shape `(n,)`, the raw outputs $z$.
- `label`: float array of shape `(n,)`, the truth $y$, 1 or 0.
- `yes_weight`: the number $c$, the weight of rows with $y = 1$.

The chance of "yes" is

$$p = \frac{1}{1 + \exp(-z)}$$

and the loss of a row is

$$\text{loss} = -c \cdot y \cdot \log(p) - (1 - y) \cdot \log(1 - p)$$

**Return** the array of the `n` losses, and their mean. The mean divides by `n`, not by weights.

Logits go up to 1000 in size. There `exp` can overflow and `p` can round to exactly 0 or 1, although the true loss is an ordinary number: for $z = -1000$ and $y = 1$ it is $1000 \cdot c$. The answer must be right there too. Do not change the inputs.
