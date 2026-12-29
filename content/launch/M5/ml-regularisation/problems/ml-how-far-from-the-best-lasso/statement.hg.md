Diye gaye Lasso weights ke liye, bina training ke, certificate nikaalo ki unka cost best se kitna door ho sakta hai.

$n$ rows aur price $\lambda > 0$ ke liye weights $w$ ka cost hai

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

$n$ numbers wala vector $u$ **allowed** hai agar $X$ ke **har** column $x_j$ ke liye $|x_j \cdot u| \le n \lambda$. Allowed $u$ ke liye

$$B(u) = \frac{1}{n} \, y \cdot u - \frac{1}{2n} \|u\|^2$$

Tab har allowed $u$ aur **saare** weights $w'$, best wale bhi, ke liye $B(u) \le C(w')$. Leftover $r = y - Xw$ lo aur uske saare multiples $u = cr$ dekho, koi bhi real $c$, negative bhi.

**`certify(X, y, lam, W)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `W` ka `(m, d)`: har row weights ka ek offer. **`(m, 3)` shape ka array return karo**, har offer ke liye:

- uska cost $C(w)$,
- uska bound: un saare $c$ par jinke liye $cr$ allowed hai, **sabse bada** $B(cr)$,
- uska gap: cost minus bound.

$\|r\|^2 \le 0.000000000001$ ho to leftover ko 0 maano; tab bound 0 hai. Inputs mat badalna.
