Ek lab ke paas cricket shots ki thodi si photos hain. Unse zyada kaam lene ke liye wo do photos ko ek doosre par rakhti hai aur model se dono shots poochti hai, har ek ko uske hisse jitna. Isi ko **mixup** kehte hain.

`x` mein ek batch hai: har row mein ek photo, `d` numbers ki tarah. `y` mein har row ki class hai, 0 se `k - 1` tak. `perm` har row ka saathi batata hai: row `i` original batch ki row `perm[i]` ke saath milti hai. `lam` mein har row ke liye 0 se 1 tak ka ek hissa $\lambda_i$ hai.

$$\hat{x}_i = \lambda_i \cdot x_i + (1 - \lambda_i) \cdot x_{\text{perm}[i]}$$

Model linear hai. Mili hui photo ke `k` scores ki row $z_i = \hat{x}_i W + b$ hai. Class $c$ ko wo itna chance deta hai:

$$p_{i,c} = \frac{\exp(z_{i,c})}{\sum_j \exp(z_{i,j})}$$

Row `i` ka loss dono classes ko ginta hai, har ek ko uske hisse ke saath:

$$L_i = -\lambda_i \cdot \log p_{i,y_i} - (1 - \lambda_i) \cdot \log p_{i,y_{\text{perm}[i]}}$$

Yahan $\log$ natural logarithm hai. Scores **bahut bade** ho sakte hain, hazaaron mein ya usse zyada, aur loss tab bhi sahi hona chahiye.

**`blend_and_score(x, y, perm, lam, W, b)` likho.** `x` ka shape `(n, d)` hai, `y`, `perm` aur `lam` ka `(n,)`, `W` ka `(d, k)` aur `b` ka `(k,)`. `(n, d)` shape ka mila hua batch aur `(n,)` shape ke losses return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
