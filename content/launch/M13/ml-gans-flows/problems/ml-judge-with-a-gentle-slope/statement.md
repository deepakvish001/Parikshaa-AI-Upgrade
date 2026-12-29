Compute the gradient penalty of a WGAN critic with one hidden layer, and its exact gradients by the weights.

**Write `slope_penalty(real, fake, mix, W, b, a, lam, bend)`.** `real`, `fake` `(n, d)`, `mix` `(n,)`, `W` `(d, h)`, `b`, `a` `(h,)`; `bend` is `"tanh"` or `"softplus"`, where softplus is $\log(1 + \exp(u))$ (natural log).

The critic scores a row $x$ of `d` numbers:

$$f(x) = \sum_{j=1}^{h} a_j \, \phi(u_j), \qquad u_j = \sum_{i=1}^{d} x_i W_{ij} + b_j$$

$\phi$ is the bend. Point $k$ mixes real $r_k$ and fake $q_k$ with $e_k$ (`mix`, from 0 to 1): $p_k = e_k r_k + (1 - e_k) q_k$. The penalty is

$$P = \frac{\text{lam}}{n} \sum_{k=1}^{n} \left(\|\nabla_x f(p_k)\| - 1\right)^2$$

with $\nabla_x f$ the gradient of the score by the input and $\| \cdot \|$ the usual vector length.

**Return four things:** $P$, and its exact gradients by `W`, `b` and `a`, each shaped like its weight.

A point where $\|\nabla_x f\|$ is exactly 0 still adds $\text{lam} / n$ to $P$ but 0 to all gradients. The points $p_k$ are fixed: they do not depend on the weights. Large $|u_j|$ must not give `inf` or `nan`. Do not change the inputs.
