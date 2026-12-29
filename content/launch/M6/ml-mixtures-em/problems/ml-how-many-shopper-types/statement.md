Choose among fitted Gaussian mixtures with BIC, after counting each model's **free numbers**.

Every model has `k` weights that add up to 1 and `k` mean vectors for `n` shoppers of `d` numbers. Covariances depend on the shape:

- `spherical`: each group has one variance, the same in all directions;
- `diag`: each group has its own variance for each of the `d` numbers, no covariances;
- `tied`: all groups share **one** full covariance matrix;
- `full`: each group has its own full covariance matrix.

A covariance matrix is symmetric, and a number fixed by the others is not free. With $P$ free numbers and fitted log-likelihood $L$:

$$\text{BIC} = P \cdot \log(n) - 2 L$$

with natural log. The smallest BIC is best. On a tie the model with fewer free numbers wins; if still equal, the one that comes first.

**Write `pick_model(n, d, shapes, ks, logliks)`.** `shapes` is a list of `m` words, `ks` an integer array and `logliks` a float array of length `m`. **Return the index of the best model** (from 0), **the array of $P$ values and the array of BIC values**.
