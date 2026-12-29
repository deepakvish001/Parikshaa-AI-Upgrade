Train a linear softmax policy on one fixed log with PPO clipping, and undo an epoch that moves too far.

**Write `careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit)`.** Turn `i` has features `X[i]` ($x_i$), move `act[i]` ($a_i$), stored log chance `old_logp[i]` and advantage `adv[i]` ($A_i$). `theta`: one row per feature, one column per move. $\pi(\cdot \mid x) = \text{softmax}(x^\top \theta)$, and

$$r_i = \exp(\log \pi(a_i \mid x_i) - \text{old}_i)$$

**One step** on a block $B$ of turns, where $\text{clip}(r)$ pushes $r$ into $1 - c$ to $1 + c$ and $c$ is `clip`:

$$L = -\frac{1}{|B|} \sum_{i \in B} \min(r_i \cdot A_i,\ \text{clip}(r_i) \cdot A_i) \qquad \theta \leftarrow \theta - lr \cdot \nabla_\theta L$$

When both parts of the `min` are equal, take the slope of the first.

**One epoch** goes through turns in order, in blocks of `size`; the last block may be shorter ($|B|$ is its true length).

**After each epoch**, over **all** `n` turns:

$$K = \frac{1}{n} \sum_{i} (r_i - 1 - \log r_i)$$

If $K$ is **greater** than `limit`, undo this whole epoch and stop. Else go on, up to `epochs` epochs.

**Return the final `theta`, the number of epochs kept, and $K$ for the returned weights.** Do not change the inputs.
