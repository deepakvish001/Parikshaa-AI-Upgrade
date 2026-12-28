Ek layer batch ke har column ko batch ke apne hi numbers se level karti hai. $N$ rows aur $D$ columns ke liye, column dar column:

$$\mu_j = \frac{1}{N} \sum_{i} x_{ij} \qquad \sigma_j^2 = \frac{1}{N} \sum_{i} (x_{ij} - \mu_j)^2$$

$$z_{ij} = \frac{x_{ij} - \mu_j}{\sqrt{\sigma_j^2 + eps}} \qquad y_{ij} = \gamma_j z_{ij} + \beta_j$$

Baaki network $y$ ko ek number, loss $E$, mein badalta hai aur tumhe `grad_y` deta hai, jisme row $i$ aur column $j$ par $\frac{\partial E}{\partial y_{ij}}$ hai. Ab is layer se blame ko wapas bhejo.

Dhyan rahe: jab ek $x_{ij}$ hilta hai to $\mu_j$ aur $\sigma_j^2$ bhi hilte hain, aur unke saath column $j$ ki **saari** rows. $x_{ij}$ ke gradient mein har wo raasta ginna hai jisse wo loss ko badalta hai.

**`blame(x, gamma, beta, eps, grad_y)` likho.** `x` aur `grad_y` ka shape $(N, D)$ hai, `gamma` aur `beta` ki lambai $D$ hai. Teen arrays return karo:

- $\frac{\partial E}{\partial x}$, shape $(N, D)$;
- $\frac{\partial E}{\partial \gamma}$, lambai $D$;
- $\frac{\partial E}{\partial \beta}$, lambai $D$.

$E$ poore batch ka loss hai: rows par sum lo, $N$ se ek baar aur divide mat karo. Inputs ko mat badalna. Batch mein bees hazaar rows ho sakti hain, isliye har row ke saamne har row wali table ki jagah nahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
