A farm app looks at photos of leaves on a cheap phone and names the disease. A normal layer is too slow there, so the app splits its work into two thin steps.

The photos have the shape $(N, C, H, W)$: photo, channel, row, column. First `pad` rows and columns of zeros go on all four sides; call the result $P$.

**Step 1: look.** Every channel has **one stencil of its own**. `stencils` has the shape $(C, 1, k_h, k_w)$. The stencil of channel $c$ sees only channel $c$, moves `stride` $s$ places at a time in both directions, and is not turned. Each result is then cut to the range from 0 to 6:

$$D[n, c, i, j] = \min\left(6, \max\left(0, \sum_{a, b} \text{stencils}[c, 0, a, b] \cdot P[n, c, s i + a, s j + b]\right)\right)$$

**Step 2: mix.** At every place the $C$ numbers become $O$ new ones. `mix` has the shape $(O, C)$, `bias` has $O$ numbers, and nothing is cut here:

$$Y[n, o, i, j] = \text{bias}[o] + \sum_{c} \text{mix}[o, c] \cdot D[n, c, i, j]$$

The output has $A$ rows and $B$ columns: $A$ is $(H + 2 \cdot \text{pad} - k_h)/s$ rounded down, plus 1, and $B$ is $(W + 2 \cdot \text{pad} - k_w)/s$ rounded down, plus 1.

**What does it save?** A normal layer has kernels of shape $(O, C, k_h, k_w)$ and gives an output of the same shape. Count the multiplications of a weight with a number, zeros of the padding included, bias and cutting not included. `share` is the count of the two thin steps divided by the count of the normal layer.

**Write `thin_layer(photos, stencils, mix, bias, stride, pad)`.** Return the output $Y$ of shape $(N, O, A, B)$ and `share`. The stencils always fit. Do not change the inputs. The program around your function reads the cases and prints the results.
