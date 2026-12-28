A shop has `n` shoppers, each with `d` numbers, and `k` groups. A shopper need not belong to one group only: `shares[i][j]` says how much of shopper $i$ belongs to group $j$, and each row adds up to 1. From these shares, describe every group again.

The size of group $j$ is $N_j = \sum_i r_{ij}$, where $r_{ij}$ is the share. Then

$$w_j = \frac{N_j}{n}, \quad \mu_j = \frac{1}{N_j} \sum_i r_{ij} x_i, \quad C_j = \frac{1}{N_j} \sum_i r_{ij} (x_i - \mu_j)(x_i - \mu_j)^\top + \text{floor} \cdot I$$

Here $w_j$ is the weight, $\mu_j$ the new mean (a vector of `d` numbers), $C_j$ the `d` by `d` covariance and $I$ the identity matrix. The floor keeps a flat group from getting a variance of 0.

If $N_j$ is 0, the group is **empty**: its weight is 0, and it gets the mean and covariance of **all** shoppers, each counted once, with the floor added in the same way.

**Write `refit_groups(x, shares, floor)`.** `x` has the shape `(n, d)` and `shares` the shape `(n, k)`. Return the weights `(k,)`, the means `(k, d)` and the covariances `(k, d, d)`. Do not change the inputs.
