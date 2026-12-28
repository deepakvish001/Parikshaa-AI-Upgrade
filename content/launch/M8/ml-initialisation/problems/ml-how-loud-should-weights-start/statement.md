Before a network learns anything, its weights are random numbers. Think of a volume knob: too low and the signal dies out, too high and it screams. The right volume depends on how many numbers a layer takes in and gives out.

A dense layer turns `n_in` numbers into `n_out` numbers. Its weights are a table of shape `(n_out, n_in)`: **one row for each output**. A `rule` names the variance (the square of the spread) that the weights should have:

- `lecun`: $v = \frac{1}{n_{in}}$
- `xavier`: $v = \frac{2}{n_{in} + n_{out}}$
- `he`: $v = \frac{2}{n_{in}}$

You get ready-made random numbers `raw`, already of shape `(n_out, n_in)`. A `form` says what kind they are:

- `normal`: `raw` has mean 0 and variance 1. Multiply every number by $\sqrt{v}$.
- `uniform`: `raw` lies evenly between 0 and 1. Stretch it so that 0 becomes $-a$, 1 becomes $+a$ and 0.5 becomes 0, where $a = \sqrt{3v}$. Numbers spread evenly from $-a$ to $a$ have variance exactly $v$.

**Write `start_weights(raw, rule, form)`.** `raw` is a 2-D float array, `rule` and `form` are the words above. Return the weights as a new array of the same shape. Do not change `raw`.

The program around your function reads the cases and prints the results.
