A handloom shop checks saree borders for weaving faults. One big stencil would see a whole motif at once. The engineer lays several small $3 \times 3$ stencils one after another instead, and wants to see the result and the price of both ways.

The photo has the shape $(C, H, W)$: channels, rows, columns. The block has $n$ convolution layers. Layer $i$ has the kernels $K$ of shape $(O, I, 3, 3)$, where $I$ is the channel count that comes in and $O$ the one that goes out, and one bias $b_o$ for each output channel. It slides with stride 1 over its input $X$ with **one border of zeros** on all four sides, so rows and columns stay the same in number, and **every** layer ends with a ReLU:

$$Y[o, r, c] = \max\left(0,\; b_o + \sum_{m=0}^{I-1} \sum_{i=0}^{2} \sum_{j=0}^{2} K[o, m, i, j] \cdot X[m, r + i - 1, c + j - 1]\right)$$

Places outside the photo are 0. The kernel is not turned round. After the last layer a pool keeps the largest value of each $2 \times 2$ block (stride 2). A last row or column without a partner is dropped.

For the price, find three whole numbers:

- **view**: the side of the square of input pixels that one place can depend on, after the last ReLU and before the pool;
- **small**: all kernel weights of the $n$ layers together, without biases;
- **big**: the weights of a single layer with the same view, from the $C$ channels of the photo straight to the channels of the last layer, without biases.

**Write `small_stack(photo, kernels, biases)`.** `photo` is a float array $(C, H, W)$, `kernels` a list of $n$ float arrays $(O, I, 3, 3)$, `biases` a list of $n$ float arrays of length $O$. Return `(out, view, small, big)`, where `out` is the pooled array. Do not change the inputs. The large tests are too slow for a plain Python loop over all pixels.

The program around your function reads the cases and prints the results.
