A camera watches a relay race and must mark the few frames where the baton falls. Almost every frame is easy and empty. Each costs next to nothing, but thousands of them together drown the few that matter. So we turn down the cost of every frame the model already gets right.

For a frame with logit $z$ and truth $y$ (1: the baton falls, 0: it does not) let $\sigma(z) = 1 / (1 + \exp(-z))$ and let $r$ be the chance the model gives to the **true** answer: $r = \sigma(z)$ when $y = 1$, and $r = 1 - \sigma(z)$ when $y = 0$. The frame costs

$$\ell = a_y \cdot (1 - r)^{g} \cdot (-\log r)$$

The power $g \ge 0$ is `focus`. The factor $a_y$ is `share` when $y = 1$ and `1 - share` when $y = 0$. If $g = 0$, the middle factor is 1 for every frame.

The loss of the batch is the sum of $\ell$ over all frames, divided by the **number of frames with $y = 1$**, or by 1 if there is none.

**Write `hard_first_loss(z, y, focus, share)`.** `z` is a 1-D float array and `y` a 1-D array of 0 and 1. Return the loss of the batch and an array of the shape of `z` with the slope of that loss for each logit. The factor $(1 - r)^g$ changes with $z$ too, so it is part of the slope. Logits go up to 1000 in size: every answer must stay a finite number. Do not change the inputs.
