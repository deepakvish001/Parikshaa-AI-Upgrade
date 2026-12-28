Ek batch `N` gharon ki table hai. `D` columns mein se har ek ek feature hai: kamre, area, kiraya. Columns ke size bahut alag hain, isliye har **column** ko is batch ki `N` rows se ek level par laaya jaata hai.

Column $j$ ke liye:

$$\mu_j = \frac{1}{N}\sum_{i} x_{ij} \qquad \sigma^2_j = \frac{1}{N}\sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma^2_j + \epsilon}} \qquad y_{ij} = \gamma_j \cdot z_{ij} + \beta_j$$

Yahan $\mu_j$ column ka mean hai aur $\sigma^2_j$ uska variance, jiska divisor `N` hai (`N - 1` nahi). Chhota number $\epsilon$ (`eps`) root ke **andar** judta hai. $\gamma_j$ aur $\beta_j$ column ke do seekhe hue numbers hain: ye use naya spread aur naya centre dete hain.

**`level_columns(x, gamma, beta, eps)` likho.** `x` ki shape `(N, D)` hai aur usme **poore numbers** hain (dtype `int64`). `gamma` aur `beta` float arrays hain, shape `(D,)`. Teen float arrays return karo: `y` shape `(N, D)`, means shape `(D,)` aur variances shape `(D,)`. Jis column ke numbers barabar hon, ya batch mein ek hi row ho, uska variance 0 hai; formulas wahi rehte hain. Inputs ko mat badalna.
