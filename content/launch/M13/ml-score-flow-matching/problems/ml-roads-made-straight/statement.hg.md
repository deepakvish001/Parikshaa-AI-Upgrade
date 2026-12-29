Seedhe raaston se jude Gaussian pairs ke liye naapo ki raaste kitna kaatte hain aur unki cost kya hai, ek reflow round se pehle aur baad.

Spot $\mathbb{R}^d$ mein $X_0$ se $X_1$ jaata hai: $X_u = (1 - u) X_0 + u X_1$, $u$ 0 se 1. $(X_0, X_1)$ jointly Gaussian hai, means $m_0$, $m_1$, covariances $S_{00}$, $S_{11}$, aur (symmetric hona zaroori nahi)

$$S_{01} = \mathbb{E}[(X_0 - m_0)(X_1 - m_1)^\top]$$

Driver ki speed $v(x, u) = \mathbb{E}[X_1 - X_0 \mid X_u = x]$ hai.

$$\text{crossing} = \int_0^1 \mathbb{E}\,\|X_1 - X_0 - v(X_u, u)\|^2 \, du$$

$$\text{cost} = \mathbb{E}\,\|X_1 - X_0\|^2$$

**Ek round.** Har start $Z_0 = X_0$ ko $dZ/du = v(Z, u)$ se $u = 0$ se 1 tak chalao, $Y$ par pahunchta hai. Phir $Z_1 = Y + r$, $r$ Gaussian, mean 0, covariance $q I$, baaki sab se independent. Pairs $(Z_0, Z_1)$ purane ki jagah lete hain, naye raaston aur apni average speed ke saath.

**`roads_before_after(m0, m1, S00, S11, S01, q, M, K)` likho. Chaar numbers return karo:** $(X_0, X_1)$ ka crossing aur cost, phir $(Z_0, Z_1)$ ka.

Same digits ke liye (baaki sab exact):

- dono integrals Simpson's rule se, `M` barabar intervals (`M` even);
- drive classical Runge-Kutta order 4 se, `K` barabar steps; $Y$ wahi jagah hai jahan rule pahunchta hai, thoda off ho tab bhi.

Inputs ko mat badalna.
