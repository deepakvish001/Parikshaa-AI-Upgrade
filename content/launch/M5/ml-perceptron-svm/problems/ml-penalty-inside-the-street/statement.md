Several candidate borders are compared on the same rows. A border has weights $w$ and a bias $b$. For row $i$ with label $y_i$ (`1` or `-1`) its margin is

$$m_i = y_i\,(w \cdot x_i + b)$$

It is not enough to be on the correct side. A row with $m_i$ below 1 stands inside the street around the border and pays $1 - m_i$. A row with $m_i$ of 1 or more pays nothing. With a penalty $\lambda$ (the argument `lam`) on long weights the cost of a border is

$$J(w, b) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - m_i)$$

Here $n$ is the number of rows and $\|w\|^2$ is the sum of the squares of the weights. The bias is not penalised. To improve a border we need the slope of $J$: $g_w$ for the weights and $g_b$ for the bias. The payment has a corner at $m_i = 1$, and there the slope is not fixed. So each row gets a share $a_i$ of the slope:

- $a_i = 1$ when $m_i < 1$;
- $a_i = 0$ when $m_i > 1$;
- $a_i$ = `corner` when $m_i$ is exactly 1, where `corner` is a given number from 0 to 1.

$$g_w = \lambda w - \frac{1}{n}\sum_{i=1}^{n} a_i\,y_i\,x_i, \qquad g_b = -\frac{1}{n}\sum_{i=1}^{n} a_i\,y_i$$

**Write `street_penalty(X, y, W, B, lam, corner)`.** `X` has shape `(n, d)` and `y` has shape `(n,)`. Row `k` of `W`, shape `(m, d)`, and entry `k` of `B`, shape `(m,)`, are border number `k`. Return `J` of shape `(m,)`, the slopes for the weights of shape `(m, d)` and the slopes for the biases of shape `(m,)`. A large test has up to 3,600,000 pairs of a row and a border. Do not change the inputs.
