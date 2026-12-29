Encode photos into `k` numbers, rebuild them, measure the error, and count how much storage this saves.

**Write `squeeze_and_rebuild(X, m, E, D)`.** Float arrays: `X` `(n, d)`, one photo a row; `m` `(d,)`, the average photo; `E` `(d, k)`, encoder weights; `D` `(k, d)`, decoder weights. For a photo $x$:

$$z_j = \sum_{p=1}^{d} (x_p - m_p) \cdot E_{pj}$$

$$\hat{x}_p = m_p + \sum_{j=1}^{k} z_j \cdot D_{jp}$$

$z_j$ is the `j`-th number of the photo's **code**, and $\hat{x}_p$ is pixel `p` of the rebuilt photo.

**Return three things:**

- the rebuilt photos, `(n, d)`;
- each photo's error, `(n,)`: the mean over its `d` pixels of the squared difference between rebuilt and old pixel;
- the numbers saved, a whole number. Before, all of `X` was stored. Now the `n` codes are stored, plus `D` and `m` once. `E` is thrown away. The answer is negative if the new way needs more.
