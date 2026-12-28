Feeke print mein syaahi ka har daag jagah $X_0 \in \mathbb{R}^d$ se shuru hota hai aur use naye print mein apni saathi jagah $X_1 \in \mathbb{R}^d$ tak pahunchna hai. Wo seedhe raaste par ek hi speed se chalta hai, time $u$ 0 se 1 tak:

$$X_u = (1 - u) X_0 + u X_1$$

Jodi $(X_0, X_1)$ jointly Gaussian hai. Means $m_0$ aur $m_1$ hain, covariances $S_{00}$ aur $S_{11}$ hain, aur

$$S_{01} = \mathbb{E}[(X_0 - m_0)(X_1 - m_1)^\top]$$

jisme row $X_0$ ke coordinate ki hai. $S_{01}$ ka symmetric hona zaroori nahi.

Raaste ek doosre ko kaatte hain. Jo driver sirf time $u$ aur jagah $x$ jaanta hai, saathi ko nahi, uske paas wahan ki average speed se behtar kuch nahi:

$$v(x, u) = \mathbb{E}[X_1 - X_0 \mid X_u = x]$$

Do numbers jodiyon ke set ko batate hain. **Crossing** ye hai ki asli speeds driver ki speed se kitni alag hain, aur **cost** raaste ki lambai ke square ka mean hai:

$$\text{crossing} = \int_0^1 \mathbb{E}\,\|X_1 - X_0 - v(X_u, u)\|^2 \, du$$

$$\text{cost} = \mathbb{E}\,\|X_1 - X_0\|^2$$

**Marammat ka ek round.** Har shuruaat $Z_0 = X_0$ driver ki speed se chalti hai, $dZ/du = v(Z, u)$, $u = 0$ se $u = 1$ tak, aur $Y$ par utarti hai. Naya print taaza daana jodta hai: $Z_1 = Y + r$, jisme $r$ Gaussian hai, mean 0 aur covariance $q I$, aur kisi aur cheez par nirbhar nahi. Jodiyan $(Z_0, Z_1)$ purani jodiyon ki jagah leti hain, naye seedhe raaston aur apni nayi average speed ke saath.

**`roads_before_after(m0, m1, S00, S11, S01, q, M, K)` likho.** Chaar numbers return karo: jodiyon $(X_0, X_1)$ ki crossing aur cost, phir jodiyon $(Z_0, Z_1)$ ki crossing aur cost.

Do kaam steps mein hote hain, taaki sabke digits ek jaise aayein; baaki sab exact hai.

- Dono integrals Simpson's rule se, `M` barabar intervals ke saath; `M` even hai.
- Drive classical Runge-Kutta rule (order 4) se, `K` barabar steps ke saath. $Y$ wahi jagah hai jahan ye rule utarta hai, thodi galat ho tab bhi.

Inputs ko mat badalna.
