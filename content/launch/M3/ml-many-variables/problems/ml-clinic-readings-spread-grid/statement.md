Return the covariance matrix of the columns of `X`.

`X` has one row per patient and one column per reading (`d` columns). With $x_{ka}$ reading $a$ of patient $k$ and $m_a$ its mean:

$$C_{ab} = \frac{1}{n - f} \sum_{k=1}^{n} (x_{ka} - m_a)(x_{kb} - m_b)$$

$f$ is NumPy's `ddof`: `0` or `1`, given per case.

**Write `spread_grid(X, ddof)`.** `X` is a 2-D float array.

**Return the `d` by `d` array $C$.** If $n - f$ is `0` (one patient with `ddof` 1), return zeros. Do not change the input.

A column's values can be near a million and differ only a little; the matrix must stay correct. The surrounding program reads the cases and prints the results.
