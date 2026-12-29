**Find the bug** in a training step where **frozen** layers (which must keep their weights) still move.

The network has $L$ layers with weight matrices $W_1, \dots, W_L$ and no biases. With $H_0 = X$, every layer but the last gives $H_l = \max(H_{l-1} W_l, 0)$; the last gives $H_{L} = H_{L-1} W_{L}$, one column of guesses. The slope of $\max(z, 0)$ is 1 for $z > 0$, else 0. The loss over the $n$ rows is

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

`forward` is right and stays as it is. **`train_step(W, V, X, y, frozen, lr, mu, decay)` should** do one step on all rows, changing the lists `W` and `V`. `V[l]` is a layer's velocity, shaped like `W[l]`, zeros before the first phase. Let $g_l$ be the exact slope of the loss for $W_l$ with all weights as before the step. Training goes in phases, each with its own frozen layers.

- A layer that is not frozen: first $V_l \leftarrow \text{mu} \cdot V_l + g_l + \text{decay} \cdot W_l$ (old $W_l$), then $W_l \leftarrow W_l - \text{lr} \cdot V_l$.
- A frozen layer (`frozen[l]` is 1): $W_l$ and $V_l$ **both** stay exactly as they are. When a later phase unfreezes it, it goes on from there.

Layers that are not frozen always use their exact slope, wherever the frozen ones stand.

**What people see.** With `decay` 0, a layer frozen from the very first step stays put. One frozen in a later phase slides on for a while. With `decay` above 0, every frozen layer keeps shrinking.

**Find what is wrong and repair `train_step`.**
