Compute the focal loss of a batch of yes/no predictions, and its slopes. It turns down the cost of frames the model already gets right.

**Write `hard_first_loss(z, y, focus, share)`.**

- `z`: 1-D float array of logits, one per frame.
- `y`: 1-D array of 0 and 1, the truth.
- `focus`: the power $g \ge 0$.
- `share`: the weight of the frames with $y = 1$.

Let $\sigma(z) = 1 / (1 + \exp(-z))$, and let $r$ be the chance given to the **true** answer: $r = \sigma(z)$ when $y = 1$, and $r = 1 - \sigma(z)$ when $y = 0$. A frame costs

$$\ell = a_y \cdot (1 - r)^{g} \cdot (-\log r)$$

Here $a_y$ is `share` when $y = 1$ and `1 - share` when $y = 0$. If $g = 0$, the middle factor is 1 for every frame.

The batch loss is the sum of $\ell$ over all frames, divided by the **number of frames with $y = 1$**, or by 1 if there is none.

**Return** the loss and an array shaped like `z` with the slope of that loss for each logit. The factor $(1 - r)^g$ changes with $z$ too, so it is part of the slope. Logits go up to 1000 in size: every answer must stay finite. Do not change the inputs.
