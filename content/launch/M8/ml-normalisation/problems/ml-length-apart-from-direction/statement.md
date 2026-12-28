A dense layer has `K` output units. Unit $i$ has a weight row $w_i$ of `D` numbers. Here nobody stores $w_i$ itself. The layer stores a number $g_i$, which sets the **length**, and a row $v_i$, of which only the **direction** counts:

$$w_i = g_i \cdot \frac{v_i}{\|v_i\|} \qquad \|v_i\| = \sqrt{\sum_{j} v_{ij}^2} \qquad Y = X W^\top$$

`X` has shape `(N, D)`, the rows $w_i$ form $W$ of shape `(K, D)`, and the outputs `Y` have shape `(N, K)`. There is no bias.

Training needs the slopes of the loss $L$ for the stored numbers. The rest of the network hands back `dY`, which holds $\partial L / \partial Y$, shape `(N, K)`. From it follows the slope for the weights that were really used:

$$\frac{\partial L}{\partial W} = dY^\top X$$

Call row $i$ of this matrix $r_i$. The slope for the length knob is the part of $r_i$ that lies along the direction of $v_i$:

$$\frac{\partial L}{\partial g_i} = \frac{r_i \cdot v_i}{\|v_i\|}$$

The slope for $v_i$ is what **remains** of $r_i$ when its part along $v_i$ is taken away, times $g_i / \|v_i\|$. So it always stands at a right angle to $v_i$.

**Write `two_knobs(X, v, g, dY)`.** `v` has shape `(K, D)` and `g` shape `(K,)`. Return `Y`, the slopes for `g` (shape `(K,)`) and the slopes for `v` (shape `(K, D)`). No row of `v` is all zeros; $g_i$ may be zero or negative, and the same formulas hold. Do not change the inputs.
