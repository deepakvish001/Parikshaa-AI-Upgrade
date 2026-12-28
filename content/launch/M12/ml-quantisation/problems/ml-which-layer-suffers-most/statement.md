A small network with `L` layers has to be stored in few bits. Some layers bear this well, others spoil the answer. We may keep `m` layers exact. Which ones?

The input `X` has one example in each row. With $H_0 = X$, layer $l$ does

$$H_l = f(H_{l-1} W_l + b_l)$$

where $f$ is ReLU, $\max(0, x)$ for each number, in every layer **but the last**; the last layer has no ReLU. The answer of the network is $H_{L}$.

**Quantising a layer** changes only its weight matrix, never its bias. With $\mathrm{top} = 2^{b-1} - 1$ and one scale for the whole matrix:

$$\mathrm{scale} = \frac{\max |W_l|}{\mathrm{top}}$$

$$W_l \to \mathrm{scale} \cdot \text{round}(W_l / \mathrm{scale})$$

A matrix of zeros stays as it is.

The **error** of a changed network is the mean of the squared difference between its answer and the exact answer, over all rows and all columns of the answer. Do three steps:

1. for each layer, quantise **only this layer** and find the error;
2. choose `m` layers to keep exact: again and again take the layer with the largest error among those not yet chosen. Errors less than `0.000000001` below that largest one count as equal to it, and then the layer nearest to the input is taken;
3. quantise **all the other layers together** and find the error of this mix.

**Write `keep_exact(X, weights, biases, b, m)`.** `weights` and `biases` are lists of arrays. Return the list of `L` errors, the chosen layers in growing order (layers are numbered from 1), and the error of the mix. Do not change the inputs.
