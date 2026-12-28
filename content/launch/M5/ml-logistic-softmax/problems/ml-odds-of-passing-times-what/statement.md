A coaching class has a model for the chance $p$ that a student passes the exam. The model adds up `d` features $x_1, \dots, x_d$ of the student (hours of study, mock tests, sleep and so on), each times its weight $w_1, \dots, w_d$, plus a constant $b$:

$$\log\left(\frac{p}{1 - p}\right) = b + w_1 x_1 + w_2 x_2 + \dots + w_d x_d$$

The number $\frac{p}{1 - p}$ is called the **odds**. If 3 of 4 such students pass, $p$ is 0.75 and the odds are 3. The logarithm is natural.

The class kept the weights `w`, but lost the constant $b$ and the old features. For each of `n` students it still knows the old chance and what the student now plans to **change**: 2 more hours of study, 1 mock test less, and so on.

**Write `after_the_change(w, p, change)`.** `w` has shape `(d,)`, `p` has shape `(n,)` and `change` has shape `(n, d)`: row `i` holds what is added to each feature of student `i`. Return two arrays of shape `(n,)`: the number by which the odds of each student are multiplied, and the new chance.

A chance of exactly 0 or exactly 1 stays as it is, whatever changes; its multiplier is worked out from `w` and `change` like all others. Do not change the inputs.

The program around your function reads the cases and prints the results.
