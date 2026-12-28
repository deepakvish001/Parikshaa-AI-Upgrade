A studio restores old photos with a model. To judge it, every photo is turned into $d$ numbers. One pile holds true photos, the other holds the model's photos, and the two piles may have different sizes.

Each pile is described by its mean $\mu$, a vector of $d$ numbers, and its covariance $C$, a $d \times d$ matrix with **`ddof = 1`** (divide by the number of photos minus 1). For the two piles 1 and 2 the distance has two parts:

$$\text{centre} = \|\mu_1 - \mu_2\|^2, \qquad \text{spread} = \text{tr}(C_1) + \text{tr}(C_2) - 2 \, \text{tr}\left((C_1 C_2)^{1/2}\right)$$

Here $\text{tr}$ is the sum of the diagonal, and $(C_1 C_2)^{1/2}$ is the matrix $R$ with $R R = C_1 C_2$ whose eigenvalues are all real and at least 0. It is a true matrix root, not the root of each entry.

**Write `pile_distance(A, B)`.** `A` has shape `(n, d)` and `B` has shape `(m, d)`, one photo in each row. Return three floats: the centre part, the spread part, and their sum. Do not change the inputs.

A pile may hold fewer photos than there are numbers in a row, and a column may be constant, so a covariance need not be invertible.
