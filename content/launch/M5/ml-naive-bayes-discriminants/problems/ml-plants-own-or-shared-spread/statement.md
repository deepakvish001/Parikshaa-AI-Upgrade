Classify young plants into species with quadratic discriminant analysis, blending each species' own covariance with the shared one. Row `X[i]` has `d` measures and belongs to species `kind[i]`, a number from 0 to `K - 1`.

For species $k$ with $n_k$ plants and mean row $\mu_k$:

$$C_k = \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

$$S_k = (1 - a) \cdot \frac{C_k}{n_k - 1} + a \cdot \frac{\sum_{j} C_j}{n - K}$$

Here $i \in k$ means the plants of species $k$, $n$ is the number of all plants, and $a$ (`blend`) goes from 0, only the own spread, to 1, only the shared spread. A new plant $x$ gets for each species

$$g_k(x) = -\frac{1}{2} \log \det S_k - \frac{1}{2} (x - \mu_k)^\top S_k^{-1} (x - \mu_k) + \log \frac{n_k}{n}$$

with the natural logarithm; $\det$ is the determinant.

**Write `name_plants(X, kind, K, blend, new)`.** `X` has shape `(n, d)`, `new` shape `(m, d)`. **Return two arrays** of length `m`: the species with the highest score, and that score. Scores within `1e-7` of the highest are tied: take the **smallest** number. Do not change the inputs.

Every species has at least two plants, and every `S_k` can be inverted. The measurements may be in metres or in micrometres, so their size can be tiny or huge.
