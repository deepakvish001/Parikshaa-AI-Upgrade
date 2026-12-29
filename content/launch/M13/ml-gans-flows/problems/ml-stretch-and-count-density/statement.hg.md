Standard Gaussian $z \in \mathbb{R}^d$, density $(2\pi)^{-d/2} \exp(-\|z\|^2 / 2)$, invertible layers ke stack se guzar kar $x$ banta hai. Diye points $x$ ki log density nikaalo.

**`log_density(X, layers)` likho.** `X` `(n, d)`: **aakhir** ke points. `layers` tuples ki list hai lagne ke order mein, **pehli layer pehle**. Har ek $h$ ko $y$ banati hai, dono `d` numbers ke:

- `("affine", A, b)`: $y = A h + b$, invertible `A` `(d, d)` aur `b` `(d,)`;
- `("leaky", s)`: har coordinate $j$ ke liye $h_j \ge 0$ ho to $y_j = h_j$, warna $y_j = s \cdot h_j$, $s > 0$;
- `("permute", p)`: $y_j = h_{p_j}$, jahan `p` `(d,)` mein 0 se $d - 1$ tak har number ek baar hai.

**Har row par density ke natural log ka array `(n,)` return karo.** Inputs ko mat badalna.

`A` ka determinant float ke liye bahut bada ya chhota ho sakta hai, jabki uska logarithm ek aam number hai.
