Rows ke joden blend karo aur linear classifier ka **mixup** loss nikaalo.

`x` mein `d` numbers ki rows ka batch hai, `y` mein har row ki class (0 se `k - 1`). Row `i` asli batch ki row `perm[i]` ke saath, 0 se 1 tak ke hisse $\lambda_i$ (`lam`) se blend hoti hai:

$$\hat{x}_i = \lambda_i \cdot x_i + (1 - \lambda_i) \cdot x_{\text{perm}[i]}$$

Scores $z_i = \hat{x}_i W + b$ hain, aur class $c$ ka chance hai

$$p_{i,c} = \frac{\exp(z_{i,c})}{\sum_j \exp(z_{i,j})}$$

Row `i` ka loss dono classes ginta hai:

$$L_i = -\lambda_i \cdot \log p_{i,y_i} - (1 - \lambda_i) \cdot \log p_{i,y_{\text{perm}[i]}}$$

$\log$ natural hai. Scores **bahut bade** (hazaaron aur zyada) ho sakte hain, aur loss tab bhi exact hona chahiye.

**`blend_and_score(x, y, perm, lam, W, b)` likho.** `x` `(n, d)`, `y`, `perm`, `lam` `(n,)`, `W` `(d, k)`, `b` `(k,)`. Blended batch `(n, d)` aur losses `(n,)` return karo. Inputs ko mat badalna.
