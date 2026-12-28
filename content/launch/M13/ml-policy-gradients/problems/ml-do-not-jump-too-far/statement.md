In our card game Rang Jodo a bot has played a day of games. For every turn we stored what it saw, which card it played, how likely that move was **then**, and how much better the turn went than expected. The bot now learns from this same log several times. If it moves too far from the bot that made the log, the log is no longer true for it. So its steps are held back in two ways.

Turn `i` has the features `X[i]`, called $x_i$, the move `act[i]`, called $a_i$, the stored log chance `old_logp[i]` and the advantage `adv[i]`, called $A_i$. With the weights `theta` (one row a feature, one column a move) the bot's chances are $\pi(\cdot \mid x) = \text{softmax}(x^\top \theta)$. The ratio of now to then is

$$r_i = \exp(\log \pi(a_i \mid x_i) - \text{old}_i)$$

**One step** uses a block $B$ of turns and lowers this loss, where $\text{clip}(r)$ is $r$ pushed into the range from $1 - c$ to $1 + c$ and $c$ is `clip`:

$$L = -\frac{1}{|B|} \sum_{i \in B} \min(r_i \cdot A_i,\ \text{clip}(r_i) \cdot A_i) \qquad \theta \leftarrow \theta - lr \cdot \nabla_\theta L$$

When both parts of the `min` are equal, take the slope of the first one.

**One epoch** goes through the turns in their given order, in blocks of `size` turns. The last block may be shorter: $|B|$ is its true length.

**After each epoch** measure how far the bot has moved, over **all** `n` turns:

$$K = \frac{1}{n} \sum_{i} (r_i - 1 - \log r_i)$$

If $K$ is **greater** than `limit`, undo this whole epoch and stop. Otherwise go on, up to `epochs` epochs.

**Write `careful_training(X, act, old_logp, adv, theta, lr, clip, epochs, size, limit)`.** Return the final `theta`, the number of epochs that were **kept**, and $K$ for the returned weights. Do not change the inputs.

The program around your function reads the cases and prints the results.
