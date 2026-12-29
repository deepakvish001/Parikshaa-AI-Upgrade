Average the weights saved at the ends of late learning rate cycles, then recompute the normalisation statistics.

**The run.** `run` has one row per training step, numbered 1, 2, ..., $T$: all weights after that step, flat. The first `skip` steps are left out. Then a cycle ends every `cycle` steps: stops are `skip + cycle`, `skip + 2 * cycle`, and so on, up to $T$. The new weights are the plain average of the rows at the stops. With no stop, take the last step's row.

**The model** has two hidden layers of $a$ and $b$ units. `unpack(flat, d, a, b)` is ready and gives $A_1$ $(d \times a)$, rows $g_1, s_1$, $A_2$ $(a \times b)$, rows $g_2, s_2$, row $v$ and number $c$. For a batch $h_0$, layers $l = 1, 2$ do

$$z = h_{l-1} A_l, \qquad h_l = \text{relu}\left(g_l \odot \frac{z - \text{mean}_l}{\sqrt{\text{var}_l + 0.00001}} + s_l\right)$$

and the guess is $h_2 \cdot v + c$. $\odot$ is unit by unit; $\text{relu}$ turns negatives into 0.

**Statistics.** $\text{mean}_l$, $\text{var}_l$ (one per unit) must belong to the **new** model: the mean and variance (divided by the number of rows) of the $z$ reaching layer $l$ when the rows of `train` go through the new weights. Layer 2 is fed through a layer 1 that already uses its own correct statistics. `test` rows are guessed with them and never change them.

**Write `average_late_runs(run, skip, cycle, d, a, b, train, test)`.** `run` is `(T, size)`, `train` `(n, d)`, `test` `(m, d)`. Return a list of the two pairs `(mean, var)`, layer 1 first, and the `m` guesses. Do not change the inputs.
