Har din ke liye quadratic function ki value aur uska gradient lautao.

`d` machines hain: $x_i$ machine $i$ ke usual se zyada chale ghante (kam ho to negative). Extra bill:

$$f(x) = \sum_{i}\sum_{j} A_{ij}\, x_i\, x_j + \sum_i b_i\, x_i$$

$A_{ij}$ aur $A_{ji}$ alag ho sakte hain; $b_i$ machine $i$ ke ek ghante ka daam hai.

**`bill_and_slope(X, A, b)` likho.** `X` shape `(n, d)` ka float array hai, har row ek din; `A` `(d, d)`, `b` `(d,)`.

**Do arrays return karo:**

- bills, shape `(n,)`: har din ka $f(x)$;
- slopes, shape `(n, d)`: row $r$, column $k$ me din $r$ par $\partial f / \partial x_k$.

Inputs ko mat badalna. 20000 din ho sakte hain, to `(n, n)` array memory me nahi aata. Aas paas ka program cases padhta hai aur results print karta hai.
