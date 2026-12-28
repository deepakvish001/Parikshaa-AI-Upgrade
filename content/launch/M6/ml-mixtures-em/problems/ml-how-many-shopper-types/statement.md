A mall described its `n` shoppers by `d` numbers each and fitted several mixtures of `k` Gaussian groups. More groups and freer shapes always fit better, so each model must pay for its **free numbers**.

Every model has `k` weights that add up to 1 and `k` mean vectors. The covariances depend on the shape:

- `spherical`: each group has one variance, the same in all directions;
- `diag`: each group has its own variance for each of the `d` numbers, and no covariances;
- `tied`: all groups share **one** full covariance matrix;
- `full`: each group has its own full covariance matrix.

A covariance matrix is symmetric. A number that is fixed by the others is not free. With $P$ free numbers and the log-likelihood $L$ of the fitted model,

$$\text{BIC} = P \cdot \log(n) - 2 L$$

with the natural log. The smallest BIC is best. If several are equal, the model with fewer free numbers wins; if these are equal too, the one that comes first.

**Write `pick_model(n, d, shapes, ks, logliks)`.** `shapes` is a list of `m` words, `ks` an integer array and `logliks` a float array of length `m`. Return the index of the best model (from 0), the array of the $P$ values and the array of the BIC values.
