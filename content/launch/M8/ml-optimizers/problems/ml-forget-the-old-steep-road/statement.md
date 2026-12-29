Train with RMSProp, and find **when** each weight's effective rate recovered after a calm reference step.

`grads` is `(T, d)`: row $t$ (from 1) holds the gradients of step $t$. Each weight keeps a fading average $s_i$ of squared gradients, from 0. Step $t$:

$$s_i = \text{keep} \cdot s_i + (1 - \text{keep}) \cdot g_{t,i}^2$$

$$r_{t,i} = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_{t,i} \cdot g_{t,i}$$

`eps` is added after the root.

`calm` is a step from 1 to `T - 1`. The rate of weight $i$ is **up** at step $t$ if

$$r_{t,i} \ge \text{share} \cdot r_{calm,i}$$

The **back step** of weight $i$ is the first step after `calm` from which the rate is up at **every** step until `T`. If it was up at all steps after `calm`, that is `calm + 1`. If it is not up at step `T`, the back step is `0`.

**Write `fading_rates(grads, start, lr, keep, eps, calm, share)`.** Return the final weights (1-D float array) and the back steps (1-D integer array), both of length `d`. Do not change the inputs.
