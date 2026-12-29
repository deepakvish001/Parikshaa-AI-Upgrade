Soft memberships se har Gaussian group ka weight, mean aur covariance dobara nikaalo.

`shares[i][j]` batata hai shopper $i$ (`d` numbers ki row) `k` mein se group $j$ ka kitna hai; har row ka jod 1. Share $r_{ij}$ aur $N_j = \sum_i r_{ij}$ ke saath:

$$w_j = \frac{N_j}{n}, \quad \mu_j = \frac{1}{N_j} \sum_i r_{ij} x_i, \quad C_j = \frac{1}{N_j} \sum_i r_{ij} (x_i - \mu_j)(x_i - \mu_j)^\top + \text{floor} \cdot I$$

$I$ identity matrix hai; floor chapte group ka variance 0 hone se rokta hai.

$N_j$ 0 ho to group **khaali** hai: weight 0, aur use **saare** shoppers (har ek ek baar) ka mean aur covariance milta hai, floor usi tarah juda hua.

**`refit_groups(x, shares, floor)` likho.** `x` ka shape `(n, d)`, `shares` ka `(n, k)`. **Weights `(k,)`, means `(k, d)` aur covariances `(k, d, d)` return karo.** Inputs mat badalna.
