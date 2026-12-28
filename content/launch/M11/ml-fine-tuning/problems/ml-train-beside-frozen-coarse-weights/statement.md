A help desk wants to tune a big layer on one small machine. So the layer's matrix `W` is stored coarsely, with 4 bits a number, and never changes again. Only two thin matrices `A` and `B` beside it are trained.

**Rounding.** Read `W` row after row as one long list and cut it into blocks of `block` numbers. A block may run over the end of a row, and the last block may be shorter. The scale $s$ of a block is its largest absolute value. Each number $w$ of the block is replaced by $s \cdot v$, where $v$ is the entry of the table `levels` nearest to $w / s$. Two distances that differ by less than $10^{-9}$ count as equal: then take the lower level. A block of zeros stays zero.

**The layer.** With the rounded matrix $\hat{W}$ and rank $r$, the output for an input $x$ is

$$\hat{y} = \hat{W} x + \frac{\alpha}{r} B A x$$

The loss is the mean of $(\hat{y} - y)^2$ over all `k` examples **and** all `m` outputs.

**One step.** Take the gradients of the loss at the present `A` and `B`, both before anything moves. Then $A \leftarrow A - \text{lr} \cdot \nabla_A$ and $B \leftarrow B - \text{lr} \cdot \nabla_B$. $\hat{W}$ stays as it is.

**Write `coarse_step(W, levels, block, A, B, alpha, X, Y, lr)`.** Shapes: `W` is `(m, n)`, `levels` is `(16,)` and rising, `A` is `(r, n)`, `B` is `(m, r)`, `X` is `(k, n)` and `Y` is `(k, m)`, with one example a row. Return the largest $|W - \hat{W}|$, the loss before the step, the loss after it, the new `A` and the new `B`. Do not change the inputs.
