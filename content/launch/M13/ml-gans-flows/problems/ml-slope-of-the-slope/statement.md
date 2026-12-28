A judge gives every photo a score. A photo is a row $x$ of $d$ numbers, and the judge is a network with one hidden layer of $h$ units:

$$f(x) = \sum_{j=1}^{h} a_j \, \phi(u_j), \qquad u_j = \sum_{i=1}^{d} x_i W_{ij} + b_j$$

The bend $\phi$ is `tanh`, or `softplus`, which is $\log(1 + \exp(u))$ with the natural log.

The judge should not be too steep or too flat between real and fake photos. For each $k$ a point is mixed from the real photo $r_k$ and the fake photo $q_k$ with a given number $e_k$ from 0 to 1: $p_k = e_k r_k + (1 - e_k) q_k$. The penalty over the $n$ points is

$$P = \frac{\text{lam}}{n} \sum_{k=1}^{n} \left(\|\nabla_x f(p_k)\| - 1\right)^2$$

where $\nabla_x f$ is the gradient of the score by the photo and $\| \cdot \|$ is the ordinary length of a vector.

**Write `slope_penalty(real, fake, mix, W, b, a, lam, bend)`.** `real` and `fake` have shape `(n, d)`, `mix` shape `(n,)`, `W` shape `(d, h)`, `b` and `a` shape `(h,)`; `bend` is the string `"tanh"` or `"softplus"`. Return four things: $P$, and its exact gradients by `W`, by `b` and by `a`, each in the shape of its weight.

A point where $\|\nabla_x f\|$ is exactly 0 still adds $\text{lam} / n$ to $P$, but it adds 0 to all gradients. The points $p_k$ are fixed numbers: they do not depend on the weights. Do not change the inputs. Large $|u_j|$ must not lead to `inf` or `nan`.
