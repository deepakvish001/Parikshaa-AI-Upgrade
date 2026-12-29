Train with Adagrad and report the effective rate of every weight.

`grads` is `(T, d)`. For each weight $i$ keep the sum $s_i$ of its **squared** gradients, from 0. Step $t$, in this order:

$$s_i = s_i + g_{t,i}^2$$

$$r_i = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_i \cdot g_{t,i}$$

So a step's gradient is already in the sum when that step is taken. $r_i$ is the **effective rate**. `eps` is added **after** the root.

**Write `tired_knobs(grads, start, lr, eps)`.** `start` is the 1-D array of the `d` first weights. Return two 1-D float arrays of length `d`: the weights after all `T` steps, and the effective rates used in the last step. A weight whose gradients were all 0 has rate `lr / eps`.

Do not change the inputs: the program prints `input changed` if you do.
