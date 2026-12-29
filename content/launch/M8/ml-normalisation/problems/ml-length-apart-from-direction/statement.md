Implement a dense layer with **weight normalisation**, where the length and direction of each weight row are stored apart.

A layer has `K` outputs. Unit $i$ stores a number $g_i$ (the length) and a row $v_i$ (only its direction counts):

$$w_i = g_i \cdot \frac{v_i}{\|v_i\|} \qquad \|v_i\| = \sqrt{\sum_{j} v_{ij}^2} \qquad Y = X W^\top$$

`X` is `(N, D)`, $W$ with rows $w_i$ is `(K, D)`, `Y` is `(N, K)`. There is no bias.

The network hands back `dY` $= \partial L / \partial Y$, `(N, K)`. Then

$$\frac{\partial L}{\partial W} = dY^\top X$$

With $r_i$ row $i$ of this matrix, the slope of the length is the part of $r_i$ along $v_i$:

$$\frac{\partial L}{\partial g_i} = \frac{r_i \cdot v_i}{\|v_i\|}$$

The slope of $v_i$ is what **remains** of $r_i$ after its part along $v_i$ is removed, times $g_i / \|v_i\|$. So it is at right angles to $v_i$.

**Write `two_knobs(X, v, g, dY)`.** `v` is `(K, D)`, `g` `(K,)`. Return `Y`, the slopes for `g` `(K,)` and the slopes for `v` `(K, D)`. No row of `v` is all zeros; $g_i$ may be zero or negative, and the same formulas hold. Do not change the inputs.
