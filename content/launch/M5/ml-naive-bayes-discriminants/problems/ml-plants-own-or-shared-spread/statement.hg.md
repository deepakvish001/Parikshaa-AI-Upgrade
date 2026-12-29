Quadratic discriminant analysis se chhote paudhon ko species mein baanto, har species ke apne covariance ko saajhe wale ke saath milakar. Row `X[i]` mein `d` measures hain aur wo species `kind[i]` ki hai, jo 0 se `K - 1` tak ka number hai.

$n_k$ paudhe aur mean row $\mu_k$ wali species $k$ ke liye:

$$C_k = \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

$$S_k = (1 - a) \cdot \frac{C_k}{n_k - 1} + a \cdot \frac{\sum_{j} C_j}{n - K}$$

$i \in k$ matlab species $k$ ke paudhe, $n$ saare paudhon ki ginti, aur $a$ (`blend`) 0, sirf apna spread, se 1, sirf saajha spread, tak. Naye paudhe $x$ ko har species ke liye milta hai

$$g_k(x) = -\frac{1}{2} \log \det S_k - \frac{1}{2} (x - \mu_k)^\top S_k^{-1} (x - \mu_k) + \log \frac{n_k}{n}$$

natural logarithm ke saath; $\det$ determinant hai.

**`name_plants(X, kind, K, blend, new)` likho.** `X` ka shape `(n, d)`, `new` ka `(m, d)`. `m` lambai ke **do arrays return karo**: sabse bade score wali species, aur wo score. Sabse bade se `1e-7` ke andar wale tie hain: **sabse chhota** number lo. Inputs mat badalna.

Har species ke kam se kam do paudhe hain, aur har `S_k` invert ho sakta hai. Measurements metres ya micrometres mein ho sakte hain, isliye unka size bahut chhota ya bahut bada ho sakta hai.
