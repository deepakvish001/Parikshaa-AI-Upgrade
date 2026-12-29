Run a stack of residual blocks with random dropping of weights and of whole blocks.

Blocks are $l = 1, 2, \dots, L$ from the input. Each row $h$ passes every block, which **adds** something:

$$h \leftarrow h + F_l(h), \qquad F_l(h) = \text{relu}(h\,W_l + b_l)$$

$W_l$ is square, $b_l$ a bias row, and $\text{relu}(z)$ is $z$ when above 0, else 0. This is `test` mode.

In `train` mode two kinds of draws (numbers from 0 to 1) are given.

- **Wires.** Every weight has its own draw. It is kept when the draw is **smaller than** `wire_keep`, else 0 for this pass. Kept weights are divided by `wire_keep`. One set of weights serves the whole batch. Biases are never dropped.
- **Blocks.** Block $l$ is used with chance

$$p_l = 1 - \frac{l}{L}\,(1 - \text{last\_keep})$$

  Every row has its own draw per block. If the draw is **smaller than** $p_l$, the row becomes $h + F_l(h) / p_l$, with $F_l$ using the weights left by the wire draws. Otherwise the row passes unchanged.

**Write `run_blocks(x, weights, biases, last_keep, wire_keep, block_draws, wire_draws, training)`.** `x` is `(n, d)`, `weights` and `wire_draws` `(L, d, d)`, `biases` `(L, d)`, `block_draws` `(L, n)`. `training` is `True` or `False`; when `False` the draws are ignored. Return the rows after the last block, `(n, d)`. Do not change the inputs.
