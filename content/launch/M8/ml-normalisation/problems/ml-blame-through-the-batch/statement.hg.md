Batch normalisation layer ke gradients haath se nikaalo.

$N$ rows aur $D$ columns ke liye, column by column:

$$\mu_j = \frac{1}{N} \sum_{i} x_{ij} \qquad \sigma_j^2 = \frac{1}{N} \sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma_j^2 + eps}} \qquad y_{ij} = \gamma_j z_{ij} + \beta_j$$

Network ka baaki hissa $y$ se loss $E$ banata hai aur tumhe `grad_y` deta hai, jisme $\frac{\partial E}{\partial y_{ij}}$ hai.

Ek $x_{ij}$ hile to $\mu_j$ aur $\sigma_j^2$ bhi hilte hain, aur unke saath column $j$ ki **saari** rows. $x_{ij}$ ke gradient mein wo har raasta gina jaana chahiye jisse wo loss badalta hai.

**`blame(x, gamma, beta, eps, grad_y)` likho.** `x` aur `grad_y` ka shape $(N, D)$, `gamma` aur `beta` ki length $D$. Return karo:

- $\frac{\partial E}{\partial x}$, shape $(N, D)$;
- $\frac{\partial E}{\partial \gamma}$, length $D$;
- $\frac{\partial E}{\partial \beta}$, length $D$.

$E$ poore batch ka loss hai: rows par sum lo, $N$ se dobara divide mat karo. Inputs ko mat badalna. Batch mein bees hazaar rows ho sakti hain, to har row ke saamne har row wali table ki jagah nahi.
