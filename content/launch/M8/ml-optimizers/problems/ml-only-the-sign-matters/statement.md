Train with updates that use only the **sign** of a momentum-mixed gradient.

`grads` is `(T, d)`. Beside the weights $w$ keep a memory $m$, one per weight, starting at 0. `mix` chooses the direction, `hold` updates the memory. Step $t$, in this order:

$$c_i = \text{mix} \cdot m_i + (1 - \text{mix}) \cdot g_{t,i}$$

$$w_i = w_i - \text{lr} \cdot (\text{sign}(c_i) + \text{decay} \cdot w_i)$$

$$m_i = \text{hold} \cdot m_i + (1 - \text{hold}) \cdot g_{t,i}$$

$\text{sign}(c)$ is $1$, $-1$ or $0$. Note:

- $c$ uses the memory from **before** this step.
- The decay stands **outside** the sign and uses the weight from before this step, so it works even where $\text{sign}(c_i)$ is 0.
- The memory takes the raw gradient, not $c$ and not the sign.

**Write `sign_steps(grads, start, lr, mix, hold, decay)`.** `start` is the 1-D array of first weights. Return two 1-D float arrays of length `d`: the weights and the memory after all `T` steps. Do not change the inputs: the program prints `input changed` if you do.
