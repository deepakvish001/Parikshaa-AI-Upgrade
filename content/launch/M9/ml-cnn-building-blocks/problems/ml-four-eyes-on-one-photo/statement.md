Run a four-branch **Inception** block and the gradient back to its input.

`x` has shape $(N, C, H, W)$. All four branches read `x` and keep size $H \times W$:

1. kernels `K1`, 1 by 1;
2. kernels `K3`, 3 by 3, with one ring of zeros around;
3. kernels `K5`, 5 by 5, with two rings of zeros;
4. first the **maximum of the 3 by 3 window** around each place, channel by channel, then 1 by 1 kernels `KP`. Places outside are not part of the window, so never win.

Kernels have shape (output channels, $C$, rows, columns), not flipped, no bias. Every branch ends with $\max(0, v)$. The four results are concatenated on channels in order 1, 2, 3, 4; branches may differ in output channels.

`g` is the gradient of loss $L$ with respect to the joined output.

**Write `four_eyes(x, K1, K3, K5, KP, g)`.** Return the joined output and $\partial L / \partial x$, shaped like `x`. Do not change the inputs. The slope of $\max(0, v)$ is 0 at $v = 0$. If the window maximum appears more than once, the **first** in row order gets all the gradient.

`look(x, K)` is ready: it slides odd-sized kernels keeping the size. You write the way back. Large tests are too slow for Python loops over all numbers. All numbers are whole.
