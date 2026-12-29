Do the masking, restoring and loss of a **masked autoencoder**.

A photo has `N` tiles of `P` numbers.

**1. Choose.** The `keep` tiles with the **smallest** `noise` stay visible; the rest are hidden (tie: smaller index first).

**2. Restore.** `enc` has `keep` rows of `d` numbers, **in order of rising noise**. Build $F$ with `N` rows in photo order: a visible tile gets its row of `enc`, every hidden one the row `hole`.

**3. Guess.** $h_i$ is the mean of $F_{i-1}$, $F_i$, $F_{i+1}$ (missing ends left out). $\hat{y}_i = h_i W$, with `W` = `dec` `(d, P)`.

**4. Target.** Each tile $x_i$ is normalised by its own mean $\mu_i$ and variance $\sigma_i^2$ (divide by `P - 1`):

$$y_i = \frac{x_i - \mu_i}{\sqrt{\sigma_i^2 + 10^{-6}}}$$

**5. Loss.** Mean of $(\hat{y}_i - y_i)^2$ over the `P` pixels, then mean over **hidden** tiles only; 0 if none is hidden.

**Write `hidden_loss(tiles, noise, keep, enc, hole, dec)`.** Shapes `(N, P)`, `(N,)`, whole number, `(keep, d)`, `(d,)`, `(d, P)`. Return `N` numbers in photo order (1 hidden, 0 visible) and the loss. Do not change the inputs.
