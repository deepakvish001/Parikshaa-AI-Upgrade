From soft memberships, recompute each Gaussian group's weight, mean and covariance.

`shares[i][j]` says how much of shopper $i$ (a row of `d` numbers) belongs to group $j$ of `k`; each row adds to 1. With share $r_{ij}$ and $N_j = \sum_i r_{ij}$:

$$w_j = \frac{N_j}{n}, \quad \mu_j = \frac{1}{N_j} \sum_i r_{ij} x_i, \quad C_j = \frac{1}{N_j} \sum_i r_{ij} (x_i - \mu_j)(x_i - \mu_j)^\top + \text{floor} \cdot I$$

$I$ is the identity matrix; the floor keeps a flat group from a variance of 0.

If $N_j$ is 0 the group is **empty**: its weight is 0, and it gets the mean and covariance of **all** shoppers, each counted once, with the floor added the same way.

**Write `refit_groups(x, shares, floor)`.** `x` has shape `(n, d)`, `shares` shape `(n, k)`. **Return the weights `(k,)`, the means `(k, d)` and the covariances `(k, d, d)`.** Do not change the inputs.
