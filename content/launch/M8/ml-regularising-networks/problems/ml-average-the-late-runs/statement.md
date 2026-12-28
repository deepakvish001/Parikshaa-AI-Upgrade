A small model guesses how many minutes a train will be late. Its learning rate goes up and down in cycles, and at the end of each late cycle the model stops at a different good place. The team wants **one** model from all these stops.

**The run.** `run` has one row for each training step, numbered 1, 2, ..., $T$: all the weights after that step in one flat row. The first `skip` steps are left out. After them a cycle ends every `cycle` steps, so the stops are the steps `skip + cycle`, `skip + 2 * cycle`, and so on, up to $T$. The new model's weights are the plain average of the rows at the stops. If there is no stop at all, take the row of the last step.

**The model.** It has two hidden layers with $a$ and $b$ units. `unpack(flat, d, a, b)` is ready for you: it gives the matrix $A_1$ $(d \times a)$, the rows $g_1, s_1$ (length $a$), the matrix $A_2$ $(a \times b)$, the rows $g_2, s_2$ (length $b$), the row $v$ (length $b$) and the number $c$. For a batch $h_0$ the layers $l = 1, 2$ do

$$z = h_{l-1} A_l, \qquad h_l = \text{relu}\left(g_l \odot \frac{z - \text{mean}_l}{\sqrt{\text{var}_l + 0.00001}} + s_l\right)$$

and the guess is $h_2 \cdot v + c$. Here $\odot$ multiplies unit by unit, and $\text{relu}$ turns negative numbers into 0.

**The statistics.** $\text{mean}_l$ and $\text{var}_l$ hold one number for each unit. They must belong to the new model: when the rows of `train` go through the **new** weights, they are the mean and the variance (divided by the number of rows, not one less) of the numbers $z$ that reach layer $l$. The rows reach layer 2 through a layer 1 that already uses its own correct statistics. Rows of `test` are guessed with these statistics and never change them.

**Write `average_late_runs(run, skip, cycle, d, a, b, train, test)`.** `run` is `(T, size)`, `train` is `(n, d)` and `test` is `(m, d)`. Return a list with the two pairs `(mean, var)`, layer 1 first, and the row of `m` guesses. Do not change the inputs.
