**Find the bug** in code that tells, for every training row, how the validation error would change if that row were removed from a ridge regression.

The model has $d$ weights $w$ and a bias $b$, the pair that makes this smallest:

$$\sum_{i} (x_i \cdot w + b - y_i)^2 + \lambda \|w\|^2$$

$\lambda > 0$ is the penalty `lam`; the bias has **no** penalty. The validation loss is the mean of $(x \cdot w + b - y)^2$ over the validation rows. $E$ is that loss for the model fitted on all $n$ rows, $E_{-i}$ for the fit on the other $n - 1$ rows with the same $\lambda$.

**`row_effects(X, y, Xv, yv, lam)` should** return:

- `loss`: $E$;
- `worst`: the row number, from 0, whose removal gives the **lowest** $E_{-i}$, even if above $E$. Rows within `0.000001` of the lowest are tied; the smallest row number wins;
- `effects`: all $n$ numbers $E_{-i} - E$ in row order.

`X` has shape `(n, d)`, `Xv` shape `(m, d)`. The effects are the **exact** changes a new fit would show. There are too many rows to refit from scratch for each. Do not change the inputs.

**What people see.** `loss` is right. For an ordinary row in a big table the effect is close. For a row unlike all others (a feast with 600 plates), it is far too small, sometimes with the wrong sign. In small tables most effects are off, and sometimes the wrong row is blamed.

**Find what is wrong and repair `row_effects`.**
