The listeners of a radio station live in `K` towns along one long road. Town $k$ has $g_k$ listeners, spread around its centre $c_k$ with spread $r_k$ (a standard deviation, in km). With $w_k = g_k / \sum_j g_j$ and the bell curve

$$N(x; m, s) = \frac{1}{s \sqrt{2 \pi}} \exp\left( -\frac{(x - m)^2}{2 s^2} \right)$$

the density of listeners at place $x$ is $p(x) = \sum_k w_k \cdot N(x; c_k, r_k)$. It can have several bumps. The station wants to describe everyone with **one** bell curve $q(x) = N(x; m, s)$, and there are two ways to say how badly $q$ fits, both with the natural logarithm:

$$A(m, s) = \int p(x) \cdot \log \frac{p(x)}{q(x)} \, dx$$

$$B(m, s) = \int q(x) \cdot \log \frac{q(x)}{p(x)} \, dx$$

1. Find the $m$ and $s > 0$ that make $A$ the smallest over **all** real numbers. Work out a formula on paper; no search is needed.
2. For $B$ there is no such formula. `C` ready curves $(m_j, s_j)$ are given; find the one with the smallest $B$. So that everyone gets the same number, replace the integral by a sum over 1201 places: $z_i = -6 + i / 100$ for $i = 0, \dots, 1200$, weights $v_i$ in proportion to $\exp(-z_i^2 / 2)$ that add up to 1, and $x_i = m + s \cdot z_i$:

$$B(m, s) \approx \sum_i v_i \cdot \log \frac{q(x_i)}{p(x_i)}$$

**Write `fit_hill(people, centre, spread, m, s)`.** The first three are 1-D float arrays of length `K`, the last two of length `C`. Return `best_m, best_s, j, gap`: the answer of part 1, then the index of the best ready curve (from 0) and its $B$. If several curves are within `0.000000001` of the smallest $B$, take the smallest index. The starter holds `Z` and `V`, the values $z_i$ and $v_i$.

The program around your function reads the cases and prints the results.
