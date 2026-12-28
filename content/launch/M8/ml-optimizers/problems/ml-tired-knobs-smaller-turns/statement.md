On a sound desk some knobs are pushed hard all evening and some are hardly touched. A knob that has been pushed a lot should now turn less, and a quiet one should keep its big turns. So every weight gets a rate of its own.

You are given the gradients of all the steps: `grads` has shape `(T, d)`, one row a step, one column a weight. For each weight $i$ we keep the sum $s_i$ of its **squared** gradients. It starts at 0. Step $t$ does this, in this order:

$$s_i = s_i + g_{t,i}^2$$

$$r_i = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_i \cdot g_{t,i}$$

So the gradient of a step is already in the sum when that step is taken. $r_i$ is the **effective rate** of weight $i$. The small number `eps` is added **after** the root.

**Write `tired_knobs(grads, start, lr, eps)`.** `start` is the 1-D array of the `d` first weights. Return two 1-D float arrays of length `d`: the weights after all `T` steps, and the effective rates used in the last step. A weight whose gradients were all 0 has the rate `lr / eps`.

Do not change the inputs: the program around your function checks this and prints `input changed` if you did.
