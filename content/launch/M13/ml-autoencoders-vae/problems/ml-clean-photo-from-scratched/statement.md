A team trains a small network to repair scratched photos. They take clean photos, scratch them on purpose, and let the network rebuild them. The program below, in the starter, reports the loss and the slope for the output weights. Something is wrong with it:

- a network trained with it reports a hidden loss close to 0, but people who look at its repaired photos are not happy;
- two batches that the network repairs equally well can get very different losses.

**Find the faults and repair `restore_step(X, M, fill, W, b, V, c, w)`.** This is what it should do.

`X` has shape `(n, d)`: `n` clean photos of `d` pixels. `M` has the same shape, with 1 where a pixel is scratched (**hidden**) and 0 where it is **visible**. A hidden pixel is replaced by the number `fill`; the network sees only this scratched photo $s$. For one photo, the `k` inner numbers and the output are

$$h_j = \max\left(0,\ b_j + \sum_{p=1}^{d} s_p W_{pj}\right)$$

$$y_p = c_p + \sum_{j=1}^{k} h_j V_{jp}$$

with `W` of shape `(d, k)`, `b` of shape `(k,)`, `V` of shape `(k, d)` and `c` of shape `(d,)`.

- `hidden` is the mean squared distance between the output and the photo as it was before the scratches, over all hidden pixels of the batch together.
- `visible` is the same over all visible pixels.
- If the batch has no pixel of one kind, that mean is 0.
- The loss is `w * hidden + (1 - w) * visible`, where `w` is from 0 to 1.

Return `loss`, `hidden`, `visible` and the gradient of the loss by `V`, shape `(k, d)`. Do not change the inputs.
