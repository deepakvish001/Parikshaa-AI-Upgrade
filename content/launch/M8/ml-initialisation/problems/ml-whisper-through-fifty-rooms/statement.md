Predict how large the signal and the gradient are in every layer, from layer sizes and weight variances alone.

Layer $l$ (1 to `L`) takes $n_{l-1}$ numbers and gives $n_l$:

$$z_l = W_l h_{l-1}, \quad h_l = \phi_l(z_l)$$

$h_0$ is the input, with mean square 1. The weights of layer $l$ are drawn independently, evenly around 0, with variance $v_l$. $\phi_l$ is `R` (ReLU) or `N` (none, $z_l$ unchanged). ReLU keeps half the mean square, so $c_l = \frac{1}{2}$ for `R` and $c_l = 1$ for `N`.

**Forward.** The mean square $q_l$ of $z_l$, with $c_0 = 1$ and $q_0 = 1$:

$$q_l = n_{l-1} \cdot v_l \cdot c_{l-1} \cdot q_{l-1}$$

**Backward.** $p_l$ is the mean square of the gradient with respect to $z_l$, with $p_L = 1$:

$$p_l = c_l \cdot n_{l+1} \cdot v_{l+1} \cdot p_{l+1}$$

The **loudness** is $\log_{10}\sqrt{q_l}$ forward and $\log_{10}\sqrt{p_l}$ backward. A loudness of -3 means numbers of about a thousandth.

**Write `whisper(widths, var, kinds)`.** `widths` holds $n_0$ to $n_L$, `var` holds $v_1$ to $v_L$, `kinds` is a string of `L` letters `R` and `N`. Return:

1. the forward loudness of layer `L`,
2. the smallest forward loudness of layers 1 to `L`,
3. the backward loudness of layer 1,
4. the largest backward loudness of layers 1 to `L`.

There can be 50000 layers, and the mean squares can be far smaller or larger than any float.
