Point `x` par exponentials ke weighted sum ka Hessian lautao.

$$f(x) = \sum_{k=1}^{n} w_k \exp(a_k \cdot x)$$

$a_k$ `n` × `d` table $A$ ki row $k$ hai, $w_k$ us term ka weight, aur $a_k \cdot x$ dot product.

**Hessian** $H$ doosre derivatives ki table hai:

$$H_{ij} = \frac{\partial^2 f}{\partial x_i \, \partial x_j}$$

**`bend_table(A, w, x)` likho.** `A` shape `(n, d)` ka float array, `w` `(n,)` aur `x` `(d,)`.

**Shape `(d, d)` wala Hessian return karo.** Weight positive, negative ya zero ho sakta hai. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur tables print karta hai. Bade tests me saare terms aur input pairs par Python loop dheema hai.
