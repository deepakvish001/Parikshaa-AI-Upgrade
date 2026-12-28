Below is a method section written for this problem. **Build one training step from it**: the loss and its gradients for the encoder.

### Setup

A batch holds $B$ images of $H \times W$ pixels with $C$ channels. An image is cut into square patches with side $p$, which divides $H$ and $W$. The $N = HW / p^2$ patches are numbered row by row, from the top left. The vector $x_i$ of patch $i$ lists its pixels row by row, and for each pixel its $C$ channels one after another. So $x_i$ has $D = p^2 C$ numbers.

### Method

**Hiding.** Every patch has a noise number. With a hiding share of $h$ percent, an image keeps $K = \max(1, \lfloor N (100 - h) / 100 \rfloor)$ patches, those with the smallest noise. With equal noise the smaller patch number comes first. The other patches are hidden.

**Encoder output.** The encoder saw the kept patches in the order of rising noise. Row $r$ of its output $Z$ (shape $K \times d$) belongs to the patch with the $r$-th smallest noise.

**Decoder.** Build $F$ with $N$ rows in patch order: a kept patch gets its own row of $Z$, every hidden patch gets the same learned row $e$. With a position table $P$, a mixing table $S$ and an output matrix $A$, the guess is

$$\hat{y} = S (F + P) A$$

**Target.** Each patch is normalised by itself. The mean $\mu_i$ and variance $v_i$ are taken over the $D$ numbers of $x_i$, and the variance divides by $D - 1$:

$$y_i = \frac{x_i - \mu_i}{\sqrt{v_i + 10^{-6}}}$$

**Loss.** $L$ is the mean of $(\hat{y} - y)^2$ over all $D$ numbers of all hidden patches of the whole batch. Kept patches do not count. If nothing is hidden, $L = 0$ and all gradients are 0.

### What is reported

For every image the hidden patches, then $L$, $\partial L / \partial Z$ and $\partial L / \partial e$. The row $e$ is one and the same for the whole batch.

**Write three functions:**

- `patchify(images, p)`: from shape `(B, H, W, C)` to `(B, N, D)`.
- `hide(noise, percent)`: `noise` has shape `(B, N)`. Return `kept`, shape `(B, K)`, the kept patch numbers in the order of rising noise, and `mask`, shape `(B, N)`, with 1 for hidden and 0 for kept.
- `mae_step(images, p, noise, percent, Z, e, P, S, A)`: return `mask`, the loss, the gradient for `Z` with shape `(B, K, d)` and the gradient for `e` with shape `(d,)`. Here `P` is `(N, d)`, `S` is `(N, N)` and `A` is `(d, D)`.

Do not change the inputs. The program around your functions reads the cases and prints the results.
