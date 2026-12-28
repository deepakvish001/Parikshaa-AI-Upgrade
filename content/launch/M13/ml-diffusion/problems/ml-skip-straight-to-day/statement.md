A studio trains a model that restores old photos. Each clean photo $x_0$ must be spoiled to some day `t`. Nobody walks day by day: with noise $\epsilon$ of the same shape, one formula lands on day `t` at once.

$$x_t = \sqrt{\bar\alpha_t} \cdot x_0 + \sqrt{1 - \bar\alpha_t} \cdot \epsilon$$

Here $\bar\alpha_t$ is the share of the photo's strength still left after day `t`. It is given: `share[0]` belongs to day 1, `share[1]` to day 2, and so on. **Every photo in the batch has its own day.**

The program in the starter is broken. The studio saw this:

- for most batches it stops with an error about shapes;
- when a batch has as many photos as a photo has columns, it runs, but the photos come out with vertical stripes of weak and strong noise;
- even with one photo in the batch, the noise is weaker than it should be.

**Repair `spoil_batch(photos, noise, days, share)`.** `photos` and `noise` are float arrays of shape `(N, C, H, W)`: photos, colour channels, rows, columns. `days` is an integer array of shape `(N,)` with values from 1 to `T`, and `share` a float array of shape `(T,)`. Return the spoiled batch of shape `(N, C, H, W)`. Do not change the inputs.
