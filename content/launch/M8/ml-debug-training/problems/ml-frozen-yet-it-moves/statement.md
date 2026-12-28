A model counts birds at a lake from sound. The lab now moves it to a second lake. Training goes in **phases**, and in each phase some layers are marked **frozen**: they must keep what they know while the others learn.

The network has $L$ layers with weight matrices $W_1, \dots, W_L$ and no biases. With $H_0 = X$, every layer but the last gives $H_l = \max(H_{l-1} W_l, 0)$, number by number; the last gives $H_{L} = H_{L-1} W_{L}$, which has one column, the guesses. The slope of $\max(z, 0)$ is 1 for $z > 0$ and 0 otherwise. The loss is the mean squared error over the $n$ rows:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

`forward` is right and stays as it is. **`train_step(W, V, X, y, frozen, lr, mu, decay)` should** do one step on all rows, changing the lists `W` and `V`. `V[l]` is the velocity of a layer; it has the shape of `W[l]` and starts as zeros before the first phase. Let $g_l$ be the exact slope of the loss for $W_l$, with all weights as they were before the step.

- For a layer that is not frozen, first $V_l \leftarrow \text{mu} \cdot V_l + g_l + \text{decay} \cdot W_l$ (with the old $W_l$), then $W_l \leftarrow W_l - \text{lr} \cdot V_l$.
- For a frozen layer (`frozen[l]` is 1), $W_l$ and $V_l$ **both** stay exactly as they are. When a later phase no longer freezes it, it goes on from there.

Layers that are not frozen always use their exact slope $g_l$, wherever the frozen ones stand.

**What people see.** With `decay` 0, a layer that is frozen from the very first step stays put. A layer frozen in a later phase slides on for a while and comes to rest somewhere else. With `decay` above 0, every frozen layer keeps getting smaller. The layers that are not frozen look fine at first.

The program runs. **Find what is wrong and repair `train_step`.**
