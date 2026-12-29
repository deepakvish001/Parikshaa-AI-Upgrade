Compute a GAN's discriminator loss, the two forms of generator loss, and the slope of each on the fake scores.

**Write `forger_losses(real, fake)`.** `real` `(n,)` and `fake` `(m,)` are float arrays of scores $r_i$ and $f_j$. The discriminator's belief that a print is real is

$$\sigma(s) = \frac{1}{1 + e^{-s}}$$

Its loss:

$$L_D = -\frac{1}{n}\sum_{i=1}^{n} \log \sigma(r_i) - \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

The generator's two choices:

$$L_A = \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

$$L_B = -\frac{1}{m}\sum_{j=1}^{m} \log \sigma(f_j)$$

**Return, in this order:** $L_D$, $L_A$, $L_B$, the slopes $\partial L_A / \partial f_j$ and the slopes $\partial L_B / \partial f_j$, both `(m,)`.

`log` is natural. Scores go as far as `1000` and `-1000`, and every answer must still be a correct finite number. Do not change the inputs.
