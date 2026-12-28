A rangoli team works at one long wall. Each artist looks at **all** sketches that hang there, adds a few new ones, and nothing is ever taken down. A block of a network can work in the same way.

The input `x` has the shape $(C, H, W)$: channel, row, column. It hangs on the wall first. Then the layers $l = 1, \dots, L$ follow. Layer $l$ sees everything on the wall, all channels in the order they were hung, and adds $G_l$ new channels:

$$y_l = K_l * \max(0, \; [x, y_1, \dots, y_{l-1}])$$

- The square brackets put the channels one after the other. The cut at 0 is made only on what the layer reads: **the wall keeps the uncut numbers**.
- The star slides the kernel without turning it. $K_l$ has the shape (new channels, channels on the wall so far, $k_l$, $k_l$) with an odd $k_l$. Zeros around the sketches keep the size $H \times W$.
- The output of the block is the whole wall at the end: $[x, y_1, \dots, y_L]$.

The rest of the network then gives `g`, the gradient of the loss with respect to **that whole wall**, in the same shape. The slope of $\max(0, v)$ is 1 for $v > 0$ and 0 otherwise, also at $v = 0$.

**Write `dense_block(x, kernels, g)`.** `kernels` is a list of $L$ arrays. Return three things: the final wall, the gradient of the loss with respect to `x`, and a list with the gradient for every kernel, in the shapes of `x` and of the kernels. Do not change the inputs.

Two functions for a single layer are ready in the starter: `conv(a, K)` gives the new channels, and `conv_back(a, K, e)` takes the gradient `e` of these new channels and returns the gradients for `a` and for `K`. All given numbers are whole, and so are all results. The program around your function reads the cases and prints the results.
