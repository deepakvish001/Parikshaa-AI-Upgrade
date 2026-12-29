For given step numbers, find the round and the learning rate of a cosine schedule with warm restarts.

The rate glides down half a cosine wave, jumps back up and glides again. Each glide is a **round**, numbered from 0.

- Round 0 has `first` steps. Each later round has `mult` times as many steps as the one before. `mult` is a whole number and may be 1.
- Steps are numbered from 0 over the whole run. Round 0 holds steps $0$ to `first` $- 1$; round 1 begins at step `first`.
- Round $c$ begins at rate

$$\text{top}_c = \text{low} + (\text{high} - \text{low}) \cdot \text{fade}^{\,c}$$

- At place $p$ of a round with $L$ steps ($p = 0, 1, \ldots, L - 1$) the rate is

$$\text{low} + (\text{top}_c - \text{low}) \cdot \frac{1 + \cos(\pi p / L)}{2}$$

So a round never quite reaches `low`.

**Write `glide_again(high, low, first, mult, fade, asked)`.** `asked` is a 1-D `int64` array of step numbers, in any order. Return two arrays of the same length: the round of each step (integers) and its rate (floats).

A step number can be as large as $10^{15}$, and one step too early or too late lands in the wrong round.
