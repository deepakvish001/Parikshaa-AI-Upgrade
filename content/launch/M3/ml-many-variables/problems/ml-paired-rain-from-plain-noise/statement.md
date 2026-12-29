Repair `paired_rain(Z, mean, cov)`, which turns independent noise (mean 0, variance 1) into correlated rainfall.

Town $i$ of `d` has mean $\mu_i$ and the towns have covariance $\Sigma$. For one day with noise $z_1, \dots, z_d$:

$$x_i = \mu_i + w_{i1} z_1 + w_{i2} z_2 + \dots + w_{ii} z_i$$

In order 1, 2, and so on, town 1 uses only $z_1$, town 2 only $z_1$ and $z_2$. The weights are the same all days, give exactly the covariance $\Sigma$, and $w_{ii} \ge 0$.

**A copied gauge:** if the variance left over for a town, after the earlier ones, is below `0.000001`, then $w_{ii} = 0$ and no later town uses $z_i$. A town with variance 0 is such a town.

`Z` is a 2-D float array (days by noise numbers), `mean` `(d,)`, `cov` `(d, d)`. The result has the shape of `Z`: days by towns.

The starter is wrong:

- unlinked towns are fine;
- with 2 linked towns, town 1 varied too much and town 2 too little;
- with two gauges on one roof, whole columns became `nan`.

**Repair `paired_rain(Z, mean, cov)`.** There may be more than one fault. Do not change the inputs. The surrounding program is right.
