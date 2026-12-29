Do-layer network ke liye $J$ banaye bina kai rows par $J v$ aur $J^\top u$ nikaalo.

$$a = W_1 x + b, \qquad y = W_2 \, \phi(a), \qquad \phi(a) = \log(1 + e^a)$$

Natural log; $\phi$ har number par alag lagta hai. $J$ $x$ par `m` × `d` Jacobian hai, $J_{ij} = \partial y_i / \partial x_j$.

- **Push:** `x` disha `v` me hile to `y` $J v$ se hilta hai (`m` numbers).
- **Pull:** $u \cdot y$ har input ke saath kaise badalta hai, ye $J^\top u$ hai (`d` numbers).

**`push_and_pull(W1, b, W2, X, V, U)` likho.** Shapes: `W1` `(h, d)`, `b` `(h,)`, `W2` `(m, h)`, `X` aur `V` `(n, d)`, `U` `(n, m)`. `X`, `V`, `U` ki row $r$ saath hain, aur $J$ `X` ki row $r$ par liya jaata hai.

**Do arrays return karo: pushes `(n, m)` aur pulls `(n, d)`.**

`d` aur `m` 14000 ho sakte hain jabki `h` 2; tab akele $J$ ko 1.5 GB chahiye, tumhare paas utna nahi. $a$ ki entries hazaaron me ho sakti hain. Inputs ko mat badalna. Muft check: har row me $u \cdot (Jv)$ aur $v \cdot (J^\top u)$ same hote hain.
