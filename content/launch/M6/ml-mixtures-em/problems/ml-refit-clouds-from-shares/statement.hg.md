Ek dukaan mein `n` shoppers hain, har ek ke `d` numbers, aur `k` groups. Shopper ka ek hi group ka hona zaroori nahi: `shares[i][j]` batata hai ki shopper $i$ ka kitna hissa group $j$ mein hai, aur har row ka sum 1 hai. In shares se har group ko dobara batao.

Group $j$ ka size $N_j = \sum_i r_{ij}$ hai, jahan $r_{ij}$ share hai. Phir

$$w_j = \frac{N_j}{n}, \quad \mu_j = \frac{1}{N_j} \sum_i r_{ij} x_i, \quad C_j = \frac{1}{N_j} \sum_i r_{ij} (x_i - \mu_j)(x_i - \mu_j)^\top + \text{floor} \cdot I$$

Yahan $w_j$ weight hai, $\mu_j$ naya mean (`d` numbers ka vector), $C_j$ `d` by `d` covariance aur $I$ identity matrix. Floor kisi chapte group ka variance 0 hone se rokta hai.

Agar $N_j$ 0 hai, to group **khaali** hai: uska weight 0 hai, aur use **saare** shoppers ka mean aur covariance milta hai, har shopper ek baar gina jaata hai, aur floor usi tarah judta hai.

**`refit_groups(x, shares, floor)` likho.** `x` ki shape `(n, d)` hai aur `shares` ki `(n, k)`. Weights `(k,)`, means `(k, d)` aur covariances `(k, d, d)` return karo. Inputs ko mat badalna.
