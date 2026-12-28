A clinic writes `d` readings for each of its `n` patients: temperature, pulse, water drunk and so on. The doctor wants one grid that tells, for every pair of readings, whether they rise and fall **together**.

Let $x_{ka}$ be reading $a$ of patient $k$, and $m_a$ the mean of reading $a$ over all patients. The grid has `d` rows and `d` columns:

$$C_{ab} = \frac{1}{n - f} \sum_{k=1}^{n} (x_{ka} - m_a)(x_{kb} - m_b)$$

A positive $C_{ab}$ says that readings $a$ and $b$ are mostly high together and low together. On the diagonal, $C_{aa}$ is the variance of reading $a$. The number $f$ is called `ddof` in NumPy: it is `0` or `1`, and each case tells which.

**Write `spread_grid(X, ddof)`.** `X` is a 2-D float array, one row a patient and one column a reading. Return the `d` by `d` array $C$. If $n - f$ is `0` (one patient with `ddof` 1), return a grid of zeros. Do not change the input.

Some machines add a large fixed number to every reading, so the values of a column can be near a million while they differ only a little. The grid must stay correct for them.

The program around your function reads the cases and prints the results.
