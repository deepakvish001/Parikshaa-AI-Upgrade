A toll plaza reads number plates with a deep network. Its blocks have two roads. The **main road** has three convolutions: one of 1 by 1 that makes the channels few, one of 3 by 3, and one of 1 by 1 that makes them many again. The **side road** carries the input past them, and the two roads are added.

The maps $X$ have shape $(N, C, H, W)$: photo, channel, row, column. All kernels have shape (out, in, rows, columns) and there are no biases:

- `w1` of shape $(M, C, 1, 1)$, stride 1, then a ReLU;
- `w2` of shape $(M, M, 3, 3)$, stride $s$, one border of zeros on every side, then a ReLU;
- `w3` of shape $(O, M, 1, 1)$, stride 1.

ReLU is $\max(0, z)$. Kernels slide without being turned round. Call the result of the three steps $F(X)$. The block must return

$$Y = \text{ReLU}(F(X) + S(X))$$

The side road $S(X)$ is $X$ itself when the block keeps the shape, that is when $s = 1$ **and** $O = C$. In every other case it is a convolution of $X$ with the kernel `wp` of shape $(O, C, 1, 1)$, stride $s$, no border.

**The program in the starter is broken.** It never stops with an error, and the shape of the output is always right. This is what the team sees:

- in blocks that keep the shape, no output is ever smaller than the input at the same place;
- in blocks that make more channels, some outputs are below 0;
- in blocks with stride 2 and as many channels as before, the output seems to have the top left part of the photo laid over it.

**Repair `shortcut_block(x, w1, w2, w3, wp, stride)`.** All arrays are float arrays, and `wp` is `None` when the block keeps the shape. Return $Y$ of shape $(N, O, H', W')$ with $H' = ⌊(H - 1)/s⌋ + 1$ and the same for $W'$. Do not change the inputs. The helper `conv(x, w, stride, pad)` is correct, and so is the program around the function.
