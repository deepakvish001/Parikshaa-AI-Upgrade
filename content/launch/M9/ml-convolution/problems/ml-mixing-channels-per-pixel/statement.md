A textile printer keeps each design as a stack of $C$ paint tables, one for each paint. A mixer turns them into $O$ new paints. It works on each pixel alone: new paint $o$ at a pixel is a weighted sum of the $C$ old paints **at the same pixel**, plus a bias. This is a convolution with kernels of size 1 by 1.

The designs have shape $(N, C, H, W)$: design, paint, row, column. The weights have shape $(O, C, 1, 1)$ and the bias has length $O$:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} K[o, m, 0, 0] \cdot X[n, m, r, c]$$

Somebody wrote a fast version: put all pixels in one long table, do one matrix product, and shape the result back. **The program in the starter is broken.** This is what the workers report:

- a design with one old paint and one new paint comes out right;
- a design of a single pixel comes out right, with any number of paints;
- larger designs with several paints come out in the right shape and without any error message, but the picture is torn: numbers of different places are mixed.

**Repair `mix_channels(designs, weights, bias)`.** `designs` and `weights` are 4-D float arrays, `bias` is a 1-D float array. Return the output of shape $(N, O, H, W)$. Do not change the inputs. You may change as much of the function as you like; the idea of one matrix product for all pixels is sound and worth keeping.

The program around the function is correct. It reads the cases and prints the results.
