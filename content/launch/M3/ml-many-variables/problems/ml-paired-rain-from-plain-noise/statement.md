A flood office wants many made-up monsoon days for `d` towns. Rain in nearby towns is linked, so the numbers for one day must be linked too. The office has only plain noise: numbers from a bell curve with mean 0 and variance 1, not linked to each other. It wants towns with means $\mu_1, \dots, \mu_d$ and a given covariance matrix $\Sigma$, where $\Sigma_{ij}$ is the covariance of towns $i$ and $j$. Its plan for one day with noise $z_1, \dots, z_d$:

$$x_i = \mu_i + w_{i1} z_1 + w_{i2} z_2 + \dots + w_{ii} z_i$$

So town 1 uses only $z_1$, town 2 only $z_1$ and $z_2$, and so on. The weights $w$ are the same for all days, they give the towns exactly the covariance $\Sigma$, and the last weight $w_{ii}$ of a town is never below 0.

**A copied gauge.** Sometimes the noise of the earlier towns already fixes a town completely. We say so when the variance left over for it is below `0.000001`. Then $w_{ii} = 0$, and no later town uses $z_i$ either. A town with variance 0 is such a town too.

**The function `paired_rain(Z, mean, cov)` in the starter is meant to do this, but its days are wrong. Repair it.** `Z` is a 2-D float array with one row a day and one column a noise number; `mean` has shape `(d,)` and `cov` has shape `(d, d)`. Return an array of the shape of `Z`: one row a day, one column a town.

What the office saw:

- when the towns are not linked, all is well;
- with two linked towns, the first town varied too much and the second too little;
- with two gauges on the same roof, whole columns came out as `nan`.

There may be more than one fault. Do not change the inputs. The program around the function is right.
