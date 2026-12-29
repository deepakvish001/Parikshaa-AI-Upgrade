Find how each student's odds and chance of passing change when some features change, knowing the weights but not the constant of a logistic model.

$$\log\left(\frac{p}{1 - p}\right) = b + w_1 x_1 + w_2 x_2 + \dots + w_d x_d$$

The number $\frac{p}{1 - p}$ is called the **odds**: if 3 of 4 such students pass, $p$ is 0.75 and the odds are 3. The logarithm is natural. The weights `w` are known, but the constant $b$ and the old features are lost. For each of `n` students you know the old chance and the planned **change**: 2 more hours of study, 1 mock test less, and so on.

**Write `after_the_change(w, p, change)`.** `w` has shape `(d,)`, `p` shape `(n,)` and `change` shape `(n, d)`: row `i` holds what is added to each feature of student `i`. **Return two arrays** of shape `(n,)`: the number by which the odds are multiplied, and the new chance.

A chance of exactly 0 or exactly 1 stays as it is, whatever changes; its multiplier is worked out from `w` and `change` like all others. Do not change the inputs.
