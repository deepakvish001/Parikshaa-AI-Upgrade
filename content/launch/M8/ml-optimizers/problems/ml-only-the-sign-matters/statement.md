Here is a training step that does not care how big a gradient is. It asks only one thing of every weight: up or down? Then all weights move by the same amount.

`grads` has shape `(T, d)`, one row a step, one column a weight. Beside the weights $w$ we keep a memory $m$, one number per weight, which starts at 0. There are two shares, and they do different jobs: `mix` is used to choose the direction, `hold` is used to update the memory. Step $t$ does this, in this order:

$$c_i = \text{mix} \cdot m_i + (1 - \text{mix}) \cdot g_{t,i}$$

$$w_i = w_i - \text{lr} \cdot (\text{sign}(c_i) + \text{decay} \cdot w_i)$$

$$m_i = \text{hold} \cdot m_i + (1 - \text{hold}) \cdot g_{t,i}$$

$\text{sign}(c)$ is $1$ for a positive number, $-1$ for a negative one and $0$ for zero. Three things to note:

- $c$ is made with the memory from **before** this step.
- The decay pulls a weight towards 0. It stands **outside** the sign and uses the weight from before this step, so it works even where $\text{sign}(c_i)$ is 0.
- The memory takes in the raw gradient, not $c$ and not the sign.

**Write `sign_steps(grads, start, lr, mix, hold, decay)`.** `start` is the 1-D array of the first weights. Return two 1-D float arrays of length `d`: the weights and the memory after all `T` steps. Do not change the inputs: the program around your function checks this and prints `input changed` if you did.
