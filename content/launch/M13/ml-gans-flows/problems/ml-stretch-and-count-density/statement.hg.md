Ek kapde par ink standard Gaussian ki tarah faili hai: point $z \in \mathbb{R}^d$ par density $(2\pi)^{-d/2} \exp(-\|z\|^2 / 2)$ hai. Phir kapda layers ke ek stack se guzarta hai, **pehli layer pehle**, aur har point $z$ kisi jagah $x$ par pahunchta hai. Jahan kapda khinchta hai wahan ink patli hoti hai, jahan sikudta hai wahan gaadhi.

Ek layer point $h$ ko point $y$ par le jaati hai, dono mein $d$ numbers hain:

- `("affine", A, b)`: $y = A h + b$, jahan matrix `A` invertible hai, shape `(d, d)`, aur `b` ki shape `(d,)` hai
- `("leaky", s)`: har coordinate $j$ ke liye $y_j = h_j$ jab $h_j \ge 0$, aur $y_j = s \cdot h_j$ jab $h_j < 0$, jahan $s > 0$ ek number hai
- `("permute", p)`: $y_j = h_{p_j}$, jahan `p` ki shape `(d,)` hai aur usme 0 se $d - 1$ tak har number ek baar hai

**`log_density(X, layers)` likho.** `X` ki shape `(n, d)` hai: har row **taiyaar** kapde par ek jagah $x$ hai. `layers` tuples ki list hai, usi order mein jisme kapda unse guzra. `(n,)` shape ka array return karo jisme har row par ink ki density ka natural logarithm ho. Inputs ko mat badalna.

Matrix `A` ka determinant float ke liye bahut bada ya bahut chhota ho sakta hai, chahe uska logarithm ek aam number ho.
