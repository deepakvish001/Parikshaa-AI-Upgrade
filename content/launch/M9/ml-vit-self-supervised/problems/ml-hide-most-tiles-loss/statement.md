Satellite photos of fields are plenty, labels are few. So a model teaches itself: most tiles of a photo are hidden, and it must guess them from the few it sees. You write the part around the model: who is hidden, how the row of tokens is put back in order, and the loss.

A photo has `N` tiles, each a row of `P` pixel numbers. Do this:

**1. Choose.** Every tile has a given `noise` number. The `keep` tiles with the **smallest** noise stay visible, all others are hidden. With equal noise the tile with the smaller index comes first.

**2. Restore.** The encoder has already read the visible tiles. Its result `enc` has `keep` rows of `d` numbers, **in the order of rising noise**, not in the order of the photo. Build the full table $F$ with `N` rows in photo order: a visible tile gets its own row of `enc`, and every hidden tile gets the same row `hole`.

**3. Guess.** A tiny decoder looks at neighbours in the list. Row $h_i$ is the plain mean of the rows $F_{i-1}$, $F_i$, $F_{i+1}$; at the two ends a row that does not exist is left out of the mean. The guess is $\hat{y}_i = h_i W$, where `W`, given as `dec`, has shape `(d, P)`.

**4. Target.** The model must guess the pattern of a tile, not its brightness. So each tile $x_i$ is normalised by its own mean $\mu_i$ and variance $\sigma_i^2$. The variance divides by `P - 1`:

$$y_i = \frac{x_i - \mu_i}{\sqrt{\sigma_i^2 + 10^{-6}}}$$

**5. Loss.** Take the mean of $(\hat{y}_i - y_i)^2$ over the `P` pixels of a tile, and then the mean over the **hidden** tiles only. If no tile is hidden the loss is 0.

**Write `hidden_loss(tiles, noise, keep, enc, hole, dec)`.** The shapes are `(N, P)`, `(N,)`, a whole number, `(keep, d)`, `(d,)` and `(d, P)`. Return two things: an array of `N` numbers in photo order, 1 for hidden and 0 for visible, and the loss. Do not change the inputs.
