Repair `spoil_batch(photos, noise, days, share)`, which adds diffusion noise to jump each clean photo straight to its day. It is broken:

- most batches stop with a shape error;
- when the batch has as many photos as a photo has columns, it runs, but photos get vertical stripes of weak and strong noise;
- even with one photo, the noise is too weak.

The correct formula for a clean photo $x_0$ and noise $\epsilon$ is

$$x_t = \sqrt{\bar\alpha_t} \cdot x_0 + \sqrt{1 - \bar\alpha_t} \cdot \epsilon$$

$\bar\alpha_t$ is the share of the photo left after day `t`: `share[0]` is day 1, `share[1]` day 2, and so on. **Every photo has its own day.**

`photos` and `noise` are float arrays `(N, C, H, W)`; `days` is an integer array `(N,)` with values from 1 to `T`; `share` is a float array `(T,)`.

**Return the spoiled batch `(N, C, H, W)`.** Do not change the inputs.
