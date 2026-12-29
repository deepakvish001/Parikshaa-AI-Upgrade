**Find the bug** in a 1 by 1 convolution written as one matrix product.

Images have shape $(N, C, H, W)$, weights $(O, C, 1, 1)$, bias length $O$:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} K[o, m, 0, 0] \cdot X[n, m, r, c]$$

The starter puts all pixels in one long table, does one matrix product and shapes the result back. **It is broken:**

- one input channel and one output channel come out right;
- a single pixel image comes out right with any number of channels;
- larger images with several channels have the right shape and no error, but numbers of different places are mixed.

**Repair `mix_channels(designs, weights, bias)`.** `designs` and `weights` are 4-D float arrays, `bias` 1-D. Return $(N, O, H, W)$. Do not change the inputs. You may change as much of the function as you like; one matrix product for all pixels is a sound idea.
