Run a **dense block**, where each layer sees all earlier outputs, forward and backward.

Input `x` has shape $(C, H, W)$. Layers $l = 1, \dots, L$; layer $l$ reads everything so far and adds $G_l$ channels:

$$y_l = K_l * \max(0, \; [x, y_1, \dots, y_{l-1}])$$

- The brackets concatenate channels. The cut at 0 is only on what the layer reads: **the wall keeps the uncut numbers**.
- The star slides the kernel without flipping. $K_l$ has shape (new channels, channels so far, $k_l$, $k_l$) with odd $k_l$. Zero padding keeps size $H \times W$.
- The output is $[x, y_1, \dots, y_L]$.

`g` is the gradient of the loss with respect to **that whole output**, same shape. The slope of $\max(0, v)$ is 1 for $v > 0$, else 0 (also at $v = 0$).

**Write `dense_block(x, kernels, g)`.** `kernels` is a list of $L$ arrays. Return the final output, the gradient with respect to `x`, and a list of gradients for every kernel, shaped like `x` and the kernels. Do not change the inputs.

Ready in the starter: `conv(a, K)` gives the new channels, and `conv_back(a, K, e)` takes their gradient `e` and returns the gradients for `a` and `K`. All numbers are whole.
