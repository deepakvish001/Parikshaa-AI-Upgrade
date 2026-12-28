At an exam centre every scanned answer sheet goes to four checkers **at the same time**. One looks at single dots, one at small squares, one at larger squares, and one only at the strongest mark nearby. Their notes are put side by side. A block of a network can do the same.

The scans `x` have the shape $(N, C, H, W)$: scan, channel, row, column. The four branches all read `x`, and all keep the size $H \times W$:

1. kernels `K1` of 1 by 1,
2. kernels `K3` of 3 by 3, with one ring of zeros around the scan,
3. kernels `K5` of 5 by 5, with two rings of zeros,
4. first the **largest number in the 3 by 3 window** around each place, channel by channel, then kernels `KP` of 1 by 1. Places outside the scan are not part of the window, so they never win.

Kernels have the shape (output channels, $C$, rows, columns) and are not turned. There is no bias. Every branch ends with $\max(0, v)$ on each number. The four results are joined along the channel axis in the order 1, 2, 3, 4. The branches may have different numbers of output channels.

The rest of the network gives `g`, the gradient of the loss $L$ with respect to the joined output, in the same shape.

**Write `four_eyes(x, K1, K3, K5, KP, g)`.** Return the joined output and $\partial L / \partial x$, which has the shape of `x`. Do not change the inputs. The slope of $\max(0, v)$ is 0 at $v = 0$. If the largest number stands in a window more than once, the **first** one in row order (top row first, then from left to right) gets all of the gradient.

The function `look(x, K)` is ready in the starter: it slides kernels of any odd size and keeps the size of the scan. You write the way back. The large tests are too slow for plain Python loops over all numbers. All numbers are whole. The program around your function reads the cases and prints the results.
