Fit a single bell curve to a mixture, under forward KL (by formula) and reverse KL (best of given candidates).

Town $k$ has $g_k$ listeners, normal around $c_k$ with standard deviation $r_k$. With $w_k = g_k / \sum_j g_j$ and

$$N(x; m, s) = \frac{1}{s \sqrt{2 \pi}} \exp\left( -\frac{(x - m)^2}{2 s^2} \right)$$

the density is $p(x) = \sum_k w_k \cdot N(x; c_k, r_k)$. For $q(x) = N(x; m, s)$, natural log:

$$A(m, s) = \int p(x) \cdot \log \frac{p(x)}{q(x)} \, dx$$

$$B(m, s) = \int q(x) \cdot \log \frac{q(x)}{p(x)} \, dx$$

1. Find $m$, $s > 0$ minimising $A$ over **all** reals, by a formula worked out on paper.
2. Among `C` given curves $(m_j, s_j)$ find the smallest $B$, approximated at 1201 places $z_i = -6 + i / 100$ ($i = 0, \dots, 1200$), weights $v_i \propto \exp(-z_i^2 / 2)$ summing to 1, $x_i = m + s \cdot z_i$:

$$B(m, s) \approx \sum_i v_i \cdot \log \frac{q(x_i)}{p(x_i)}$$

**Write `fit_hill(people, centre, spread, m, s)`.** The first three are 1-D float arrays of length `K`, the last two of length `C`.

**Return `best_m, best_s, j, gap`:** part 1's answer, the best curve's index (from 0) and its $B$. Curves within `0.000000001` of the smallest $B$ tie: smallest index. The starter holds `Z` and `V`. The surrounding program reads the cases and prints the results.
