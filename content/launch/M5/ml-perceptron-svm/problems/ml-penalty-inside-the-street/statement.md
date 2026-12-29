For several candidate linear borders, compute the SVM cost and its subgradient on the same rows.

A border has weights $w$ and bias $b$. For row $i$ with label $y_i$ (`1` or `-1`) the margin is

$$m_i = y_i\,(w \cdot x_i + b)$$

A row with $m_i$ below 1 pays $1 - m_i$; a row with $m_i$ of 1 or more pays nothing. With penalty $\lambda$ (`lam`) the cost is

$$J(w, b) = \frac{\lambda}{2}\,\|w\|^2 + \frac{1}{n}\sum_{i=1}^{n} \max(0,\ 1 - m_i)$$

$n$ is the number of rows and $\|w\|^2$ the sum of squared weights. The bias is not penalised. You also need the slope of $J$: $g_w$ for the weights and $g_b$ for the bias. The payment has a corner at $m_i = 1$, so each row gets a share $a_i$:

- $a_i = 1$ when $m_i < 1$;
- $a_i = 0$ when $m_i > 1$;
- $a_i$ = `corner` when $m_i$ is exactly 1, where `corner` is a given number from 0 to 1.

$$g_w = \lambda w - \frac{1}{n}\sum_{i=1}^{n} a_i\,y_i\,x_i, \qquad g_b = -\frac{1}{n}\sum_{i=1}^{n} a_i\,y_i$$

**Write `street_penalty(X, y, W, B, lam, corner)`.** `X` has shape `(n, d)`, `y` shape `(n,)`. Row `k` of `W`, shape `(m, d)`, and entry `k` of `B`, shape `(m,)`, are border `k`. **Return `J`** of shape `(m,)`, **the weight slopes** of shape `(m, d)` **and the bias slopes** of shape `(m,)`. A large test has up to 3,600,000 pairs of a row and a border. Do not change the inputs.
