**Find the bugs** in a residual bottleneck block: a main path of three convolutions plus a side path added to it.

Maps $X$ are $(N, C, H, W)$. Kernels are (out, in, rows, columns), no biases, not flipped:

- `w1` $(M, C, 1, 1)$, stride 1, then ReLU;
- `w2` $(M, M, 3, 3)$, stride $s$, one border of zeros, then ReLU;
- `w3` $(O, M, 1, 1)$, stride 1.

ReLU is $\max(0, z)$. With $F(X)$ the result of the three, the block returns

$$Y = \text{ReLU}(F(X) + S(X))$$

The side path $S(X)$ is $X$ itself when the shape is kept ($s = 1$ and $O = C$). Otherwise it is a convolution of $X$ with `wp` $(O, C, 1, 1)$, stride $s$, no border.

**The program is broken.** It never errors and the output shape is right, but:

- in blocks that keep the shape, no output is ever smaller than the input at the same place;
- in blocks that add channels, some outputs are below 0;
- in blocks with stride 2 and as many channels, the output seems to have the top left part of the photo laid over it.

**Repair `shortcut_block(x, w1, w2, w3, wp, stride)`.** All float arrays; `wp` is `None` when the shape is kept. Return $Y$, $(N, O, H', W')$ with $H' = ⌊(H - 1)/s⌋ + 1$, likewise $W'$. Do not change the inputs. The helper `conv(x, w, stride, pad)` is correct.
