A small model at a ration shop reads names written by hand on the cards. It is a stack of $L$ blocks, numbered $l = 1, 2, \dots, L$ from the input. Each row $h$ of a batch passes through every block and the block **adds** something to it:

$$h \leftarrow h + F_l(h), \qquad F_l(h) = \text{relu}(h\,W_l + b_l)$$

$W_l$ is the block's square weight matrix, $b_l$ its bias row, and $\text{relu}(z)$ is $z$ when $z$ is above 0 and else 0. This is what happens in `test` mode.

In `train` mode two kinds of coins are thrown. All draws are given, numbers from 0 to 1.

- **Wires.** Every weight has its own draw. The weight is kept when its draw is **smaller than** `wire_keep`, else it is 0 for this pass. Kept weights are divided by `wire_keep`. One set of weights serves the whole batch. Biases are never dropped.
- **Blocks.** Block $l$ is used with the chance

$$p_l = 1 - \frac{l}{L}\,(1 - \text{last\_keep})$$

  Every row of the batch has its own draw for every block. If the draw is **smaller than** $p_l$, the row becomes $h + F_l(h) / p_l$, where $F_l$ uses the weights left by the wire coins. Otherwise the row passes this block unchanged.

**Write `run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, training)`.** The shapes are: `x` `(n, d)`, `weights` and `wire_draws` `(L, d, d)`, `biases` `(L, d)`, `block_draws` `(L, n)`. `training` is `True` or `False`; when it is `False` the draws are ignored. Return the rows after the last block, shape `(n, d)`. Do not change the inputs.
