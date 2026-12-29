Run a stack of 3 × 3 convolutions with ReLU and a pool, and compare its cost with one big kernel.

The photo is $(C, H, W)$. Layer $i$ has kernels $K$ of shape $(O, I, 3, 3)$ and one bias $b_o$ per output channel. Stride 1, **one border of zeros**, so size stays, and **every** layer ends with ReLU:

$$Y[o, r, c] = \max\left(0,\; b_o + \sum_{m=0}^{I-1} \sum_{i=0}^{2} \sum_{j=0}^{2} K[o, m, i, j] \cdot X[m, r + i - 1, c + j - 1]\right)$$

Outside is 0; the kernel is not flipped. After the last layer, a pool keeps the largest of each $2 \times 2$ block (stride 2); an unpaired last row or column is dropped.

Also find:

- **view**: the side of the input square one place can depend on, after the last ReLU and before the pool;
- **small**: all kernel weights of the $n$ layers, without biases;
- **big**: weights of one layer with the same view, from the $C$ photo channels straight to the last layer's channels, without biases.

**Write `small_stack(photo, kernels, biases)`.** `photo` is a float array $(C, H, W)$, `kernels` a list of $n$ arrays $(O, I, 3, 3)$, `biases` a list of $n$ arrays of length $O$. Return `(out, view, small, big)`, `out` the pooled array. Do not change the inputs. Large tests are too slow for a Python loop over pixels.
