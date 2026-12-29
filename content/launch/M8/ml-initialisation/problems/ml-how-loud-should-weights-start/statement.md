Scale ready-made random numbers into starting weights for a dense layer.

A layer turns `n_in` numbers into `n_out`. Its weights have shape `(n_out, n_in)`: **one row for each output**. `rule` names the variance they should have:

- `lecun`: $v = \frac{1}{n_{in}}$
- `xavier`: $v = \frac{2}{n_{in} + n_{out}}$
- `he`: $v = \frac{2}{n_{in}}$

You get random numbers `raw` of shape `(n_out, n_in)`, and `form` says what kind:

- `normal`: `raw` has mean 0 and variance 1. Multiply every number by $\sqrt{v}$.
- `uniform`: `raw` is even between 0 and 1. Stretch it so that 0 becomes $-a$, 1 becomes $+a$ and 0.5 becomes 0, where $a = \sqrt{3v}$. Such numbers have variance exactly $v$.

**Write `start_weights(raw, rule, form)`.** `raw` is a 2-D float array. Return the weights as a new array of the same shape. Do not change `raw`.
