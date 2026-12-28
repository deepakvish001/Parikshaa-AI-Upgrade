A team tunes the learning rate on a narrow model of width $n_0$ and wants the same rate to work when the width grows to $n$. The model is a small net with no bends:

$$h_1 = W x, \quad h_2 = U h_1, \quad f = v^\top h_2$$

Here $x$ has $d$ numbers, $W$ is $n \times d$ (the **input** layer), $U$ is $n \times n$ (the **hidden** layer) and $v$ has $n$ numbers (the **output** layer). You get raw numbers $Z_{W}$, $Z_{U}$, $z_{v}$ and build the weights from them in one of two ways: **plain**, or **muP** (short for maximal update parametrisation). Write $m = n / n_0$.

| layer | plain: weight | plain: rate | muP: weight | muP: rate |
|---|---|---|---|---|
| input | $Z_W / \sqrt{d}$ | $\eta$ | $Z_W / \sqrt{d}$ | $\eta \cdot m$ |
| hidden | $Z_U / \sqrt{n}$ | $\eta$ | $Z_U / \sqrt{n}$ | $\eta$ |
| output | $z_v / \sqrt{n}$ | $\eta$ | $z_v \cdot \sqrt{n_0} / n$ | $\eta / m$ |

Then take **one step** of gradient descent on the loss $\ell = \frac{1}{2}(f - y)^2$ for the one example $(x, y)$: every layer moves by its rate times its gradient, and **all gradients are taken at the old weights**. With $g = f - y$:

$$\frac{\partial \ell}{\partial v} = g \, h_2, \quad \frac{\partial \ell}{\partial U} = g \, v \, h_1^\top, \quad \frac{\partial \ell}{\partial W} = g \, (U^\top v) \, x^\top$$

**Write `one_step(ZW, ZU, zv, x, y, n0, eta, way)`**, where `way` is `"plain"` or `"mup"`. Return the output $f$ before the step and the change $f_{new} - f$ that the step makes on the same $x$. Do not change the inputs.

With plain weights the change grows with the width; with muP it keeps about the same size, which is why the narrow model's rate still fits.

The program around your function reads the cases and prints the results.
