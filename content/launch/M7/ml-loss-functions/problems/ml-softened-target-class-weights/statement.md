Compute the class-weighted cross-entropy loss with label smoothing, and its lowest possible value.

**Write `softened_loss(logits, labels, weight, soft)`.**

- `logits`: shape `(n, k)`, scores for $k$ classes.
- `labels`: `n` whole numbers from 0, the label $y$ of each row.
- `weight`: shape `(k,)`, the weight $w_c$ of each class.
- `soft`: the part of the target shared equally among **all** $k$ classes, the right one too:

$$q_c = (1 - \text{soft}) \cdot [c = y] + \frac{\text{soft}}{k}$$

Here $[c = y]$ is 1 for the labelled class and 0 for the others. With $p$ the softmax of a row's logits, the row costs

$$\ell = -\sum_c w_c \cdot q_c \cdot \log p_c$$

The batch loss is the sum of $\ell$ over all rows, **divided by the sum of the weights of their labels** ($w_y$ of every row).

Once `soft` is above 0, this loss can never reach 0. Its **floor** is the smallest batch loss possible for these labels if the logits could be anything (or the value it can get as close to as you like). Work out its formula by hand.

**Return** the loss and the floor. Logits can be as large as 1000 in size. `log` is the natural logarithm. Do not change the inputs.
