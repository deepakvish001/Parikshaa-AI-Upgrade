Do one gradient step on a three-layer linear net of width $n$, tuned at width $n_0$.

$$h_1 = W x, \quad h_2 = U h_1, \quad f = v^\top h_2$$

$x$ has $d$ numbers, $W$ is $n \times d$ (**input** layer), $U$ is $n \times n$ (**hidden**), $v$ has $n$ numbers (**output**). Build weights from raw $Z_{W}$, $Z_{U}$, $z_{v}$, **plain** or **muP** (maximal update parametrisation), with $m = n / n_0$.

| layer | plain: weight | plain: rate | muP: weight | muP: rate |
|---|---|---|---|---|
| input | $Z_W / \sqrt{d}$ | $\eta$ | $Z_W / \sqrt{d}$ | $\eta \cdot m$ |
| hidden | $Z_U / \sqrt{n}$ | $\eta$ | $Z_U / \sqrt{n}$ | $\eta$ |
| output | $z_v / \sqrt{n}$ | $\eta$ | $z_v \cdot \sqrt{n_0} / n$ | $\eta / m$ |

Then **one step** of gradient descent on $\ell = \frac{1}{2}(f - y)^2$ for $(x, y)$: each layer moves by its rate times its gradient, **all taken at the old weights**. With $g = f - y$:

$$\frac{\partial \ell}{\partial v} = g \, h_2, \quad \frac{\partial \ell}{\partial U} = g \, v \, h_1^\top, \quad \frac{\partial \ell}{\partial W} = g \, (U^\top v) \, x^\top$$

**Write `one_step(ZW, ZU, zv, x, y, n0, eta, way)`**, `way` being `"plain"` or `"mup"`. Return $f$ before the step and the change $f_{new} - f$ on the same $x$. Do not change the inputs.

Plain: the change grows with width; muP keeps it about the same.
