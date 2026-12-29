Rows ki average Gaussian log density aur covariance `S` ke respect me uska gradient lautao.

`X` me `n` subah ke `d` readings hain. Mean $\mu$ diya hai. $S$, `(d, d)`, covariance hai: symmetric positive definite, determinant $|S| > 0$. Fit hai

$$F(S) = -\frac{1}{2}\left( d \log(2\pi) + \log |S| + \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^\top S^{-1} (x_i - \mu) \right)$$

(natural log).

**`fit_and_slope(X, mu, S)` likho.** `X` `(n, d)`, `mu` `(d,)`, `S` `(d, d)`.

**Do cheezein return karo:**

- number $F(S)$;
- shape `(d, d)` ka array `G` jisme $G_{ij} = \partial F / \partial S_{ij}$, saare `d * d` cells alag variables maan kar: $S_{ij}$ hile to $S_{ji}$ wahin rahe.

Row average nahi, diya `mu` use karo. `S` ke diagonal cells 0.000001 se 100000 tak hain, `d` 100 tak, aur jawab phir bhi sahi aana chahiye. Inputs ko mat badalna.
