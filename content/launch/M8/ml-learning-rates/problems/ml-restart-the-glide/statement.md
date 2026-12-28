A training rate glides down along half a cosine wave, then jumps back up and glides again. Each such glide is a **round**. Rounds are numbered from 0.

- Round 0 has `first` steps. Every later round has `mult` times as many steps as the one before it. `mult` is a whole number and may be 1.
- The steps of the whole run are numbered from 0. Round 0 holds steps $0$ to `first` $- 1$, and round 1 begins at step `first`.
- Round $c$ begins at the rate $\text{top}_c$. Each round begins less high above `low` than the last one:

$$\text{top}_c = \text{low} + (\text{high} - \text{low}) \cdot \text{fade}^{\,c}$$

- At place $p$ of a round with $L$ steps ($p = 0, 1, \ldots, L - 1$) the rate is

$$\text{low} + (\text{top}_c - \text{low}) \cdot \frac{1 + \cos(\pi p / L)}{2}$$

So a round never quite reaches `low`: the next one begins first.

**Write `glide_again(high, low, first, mult, fade, asked)`.** `asked` is a 1-D `int64` array of step numbers, in any order. Return two arrays of the same length: the round of each asked step (integers) and its rate (floats).

A step number can be as large as $10^{15}$, and one step too early or too late lands in the wrong round.
