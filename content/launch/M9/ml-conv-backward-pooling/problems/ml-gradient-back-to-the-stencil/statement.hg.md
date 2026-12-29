Convolution ke kernel, bias aur input ke gradients nikaalo.

`x` `(N, C, H, W)` hai, kernel `w` `(O, C, kh, kw)`, har output channel ka ek bias. Chaaron taraf `p` zero rows aur columns pad karo, ye `X` hai. Kernel dono directions mein `s` chalta hai aur **palta nahi** jaata:

$$y[n, o, i, j] = \text{bias}[o] + \sum_{c, a, b} w[o, c, a, b] \cdot X[n, c, s \cdot i + a, s \cdot j + b]$$

Result mein $Ho = ⌊(H + 2p - kh)/s⌋ + 1$ rows aur $Wo = ⌊(W + 2p - kw)/s⌋ + 1$ columns. Step fit na ho to aakhri rows ya columns kabhi nahi padhe jaate.

Loss $L$ poore batch ka ek number hai, aur $g = \partial L / \partial y$ `(N, O, Ho, Wo)`.

**`stencil_gradients(x, w, g, s, p)` likho.** Return karo:

- `dw` $= \partial L / \partial w$, `w` ke shape ka;
- `db` $= \partial L / \partial \text{bias}$, `(O,)`;
- `dx` $= \partial L / \partial x$, `x` ke shape ka, bina padding; kabhi na padhi jagah ko 0.

Batch par means nahi, sums lo. Bias ki values nahi di gayi, kyunki koi jawab un par depend nahi karta. Inputs ko mat badalna.
