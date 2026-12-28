A model names the glaze on a pot. The labels were written in a hurry, so we do not want it to be 100 percent sure of any of them. We **soften** each label: with $k$ glazes, a part `soft` of the target is shared equally among **all** $k$ glazes, the right one too, and the rest stays on the label $y$:

$$q_c = (1 - \text{soft}) \cdot [c = y] + \frac{\text{soft}}{k}$$

Here $[c = y]$ is 1 for the labelled glaze and 0 for the others. Rare glazes also matter more, so glaze $c$ has a weight $w_c$. With $p$ the softmax of a pot's logits, the pot costs

$$\ell = -\sum_c w_c \cdot q_c \cdot \log p_c$$

The loss of the batch is the sum of $\ell$ over all pots, **divided by the sum of the weights of their labels** ($w_y$ of every pot).

Once `soft` is above 0, this loss can never reach 0. Its **floor** is the smallest value the batch loss could have for these labels if the logits were free to be anything (or the value it comes as close to as you like). Work out a formula for it by hand.

**Write `softened_loss(logits, labels, weight, soft)`.** `logits` has the shape `(n, k)`, `labels` holds `n` whole numbers from 0, and `weight` has the shape `(k,)`. Return the loss and the floor. Logits can be as large as 1000 in size. `log` is the natural logarithm. Do not change the inputs.
