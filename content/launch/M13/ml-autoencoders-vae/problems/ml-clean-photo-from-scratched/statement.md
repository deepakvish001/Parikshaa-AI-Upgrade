A small network learns to repair scratched photos. `restore_step(X, M, fill, W, b, V, c, w)` reports its loss and the slope for the output weights, but it has faults:

- a network trained with it reports a hidden loss close to 0, yet people are not happy with its repaired photos;
- two batches repaired equally well can get very different losses.

**Find the faults and repair it.** This is what it should do.

`X`, shape `(n, d)`, holds `n` clean photos of `d` pixels. `M` has the same shape: 1 where a pixel is scratched (**hidden**), 0 where **visible**. A hidden pixel is replaced by `fill`; the network sees only this scratched photo $s$. For one photo:

$$h_j = \max\left(0,\ b_j + \sum_{p=1}^{d} s_p W_{pj}\right)$$

$$y_p = c_p + \sum_{j=1}^{k} h_j V_{jp}$$

with `W` `(d, k)`, `b` `(k,)`, `V` `(k, d)`, `c` `(d,)`.

- `hidden`: mean squared difference between output and the clean photo, over all hidden pixels of the batch together.
- `visible`: the same over all visible pixels.
- A kind with no pixels has mean 0.
- `loss` = `w * hidden + (1 - w) * visible`, with `w` from 0 to 1.

**Return `loss`, `hidden`, `visible` and the gradient of the loss by `V`**, shape `(k, d)`. Do not change the inputs.
