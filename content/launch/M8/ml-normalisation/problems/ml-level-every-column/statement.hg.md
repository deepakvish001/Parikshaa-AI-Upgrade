Batch ke har column ko uske apne mean aur variance se normalise karo, phir dobara scale karo.

Column $j$ ke liye, `N` rows se:

$$\mu_j = \frac{1}{N}\sum_{i} x_{ij} \qquad \sigma^2_j = \frac{1}{N}\sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma^2_j + \epsilon}} \qquad y_{ij} = \gamma_j \cdot z_{ij} + \beta_j$$

Variance ka divisor `N` hai (`N - 1` nahi). Chhota $\epsilon$ (`eps`) root ke **andar** judta hai. $\gamma_j$ aur $\beta_j$ column ke seekhe hue numbers hain.

**`level_columns(x, gamma, beta, eps)` likho.** `x` ka shape `(N, D)` hai aur usme **whole numbers** (dtype `int64`) hain. `gamma` aur `beta` `(D,)` shape ke float arrays hain.

**Teen float arrays return karo:** `y` `(N, D)`, means `(D,)` aur variances `(D,)`. Barabar numbers wale column, ya ek row wale batch, ka variance 0 hai; wahi formulas lagte hain. Inputs ko mat badalna.
