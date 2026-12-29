Compute the Frechet distance (as in FID) between true photos and a model's photos, each photo given as $d$ numbers.

**Write `pile_distance(A, B)`.** `A` `(n, d)` and `B` `(m, d)`, one photo per row; the sizes may differ.

Each pile has a mean $\mu$ and a $d \times d$ covariance $C$ with **`ddof = 1`** (divide by the number of photos minus 1). Then

$$\text{centre} = \|\mu_1 - \mu_2\|^2, \qquad \text{spread} = \text{tr}(C_1) + \text{tr}(C_2) - 2 \, \text{tr}\left((C_1 C_2)^{1/2}\right)$$

$\text{tr}$ is the sum of the diagonal. $(C_1 C_2)^{1/2}$ is the true matrix root $R$ with $R R = C_1 C_2$ and all eigenvalues real and at least 0. It is not the root of each entry.

**Return three floats: the centre part, the spread part, and their sum.** Do not change the inputs.

A pile may have fewer photos than there are numbers in a row, and a column may be constant, so a covariance need not be invertible.
