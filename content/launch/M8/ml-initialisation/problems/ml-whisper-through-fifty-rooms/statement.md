A whisper goes from room to room. If each room makes it a little quieter, nobody hears it at the end. A signal in a deep network behaves the same way, and so does the gradient on its way back. You can tell what will happen from the sizes of the layers and the spread of the weights, before any weight is drawn.

Layer $l$ (from 1 to `L`) takes $n_{l-1}$ numbers and gives $n_l$ numbers:

$$z_l = W_l h_{l-1}, \quad h_l = \phi_l(z_l)$$

$h_0$ is the input, and the mean of its squares is 1. The weights of layer $l$ are drawn on their own, evenly around 0, with variance $v_l$. The function $\phi_l$ is either `R`, ReLU, or `N`, none (it leaves $z_l$ as it is). Half of the numbers in $z_l$ are below zero, so ReLU leaves half of the mean square: put $c_l = \frac{1}{2}$ for `R` and $c_l = 1$ for `N`.

**Forward.** The mean square $q_l$ of the numbers in $z_l$ is, with $c_0 = 1$ and $q_0 = 1$:

$$q_l = n_{l-1} \cdot v_l \cdot c_{l-1} \cdot q_{l-1}$$

**Backward.** Let $p_l$ be the mean square of the gradient with respect to $z_l$. It starts at the last layer with $p_L = 1$ and goes back:

$$p_l = c_l \cdot n_{l+1} \cdot v_{l+1} \cdot p_{l+1}$$

The **loudness** of a layer is $\log_{10}$ of the root of the mean square: $\log_{10}\sqrt{q_l}$ forward and $\log_{10}\sqrt{p_l}$ backward. A loudness of -3 means that the numbers are about a thousandth.

**Write `whisper(widths, var, kinds)`.** `widths` holds $n_0$ to $n_L$, `var` holds $v_1$ to $v_L$, and `kinds` is a string of `L` letters `R` and `N`. Return four numbers:

1. the forward loudness of layer `L`,
2. the smallest forward loudness of the layers 1 to `L`,
3. the backward loudness of layer 1,
4. the largest backward loudness of the layers 1 to `L`.

There can be 50000 layers, and the mean squares themselves can be far smaller or larger than any float.

The program around your function reads the cases and prints the results.
