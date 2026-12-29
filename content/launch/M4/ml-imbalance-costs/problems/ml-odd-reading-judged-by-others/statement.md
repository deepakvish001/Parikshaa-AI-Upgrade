Score how unusual each sensor box is compared with **all the other** boxes, so a wild reading cannot hide by pulling the mean and spread towards itself.

For row $x_i$ take all rows **except** row $i$, that is $n - 1$ rows. Let $\mu_i$ be their mean and $C_i$ their covariance matrix, shape `(d, d)`, with the sum of products divided by **one less than the number of these rows**, $n - 2$. The score of row $i$ is

$$s_i = (x_i - \mu_i)^\top \,(C_i + \lambda I)^{-1}\, (x_i - \mu_i)$$

where $\lambda$ is the given number `ridge`, $I$ the identity matrix, and $\top$ turns the column into a row. The ridge is added to the covariance itself, after the division.

**Write `odd_scores(readings, ridge)`.** `readings` is an array of whole numbers, shape `(n, d)`. **Return the `n` scores** in the order of the rows. With up to 30000 rows there is no time to build and solve a new matrix for each row. Do not change the inputs.
