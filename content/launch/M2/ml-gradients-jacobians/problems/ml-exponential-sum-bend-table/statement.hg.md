Machine learning ke kai loss exponentials ka sum hote hain. Ek aisa loss lo jisme $n$ terms aur $d$ inputs hain:

$$f(x) = \sum_{k=1}^{n} w_k \exp(a_k \cdot x)$$

Yahan $a_k$ table $A$ ki row $k$ hai, jisme $n$ rows aur $d$ columns hain, $w_k$ us term ka weight hai, aur $a_k \cdot x$ us row ka point $x$ ke saath dot product hai.

**Hessian** $H$ saare second derivatives ka table hai. Wo batata hai ki ek input hilne par $f$ ka har slope kitna badalta hai:

$$H_{ij} = \frac{\partial^2 f}{\partial x_i \, \partial x_j}$$

**`bend_table(A, w, x)` likho.** `A` float array hai, shape `(n, d)`, `w` ka shape `(n,)` hai aur `x` ka shape `(d,)`. Point `x` par $f$ ka Hessian return karo, shape `(d, d)` ka array. Weight positive, negative ya zero ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tables print karta hai. Bade tests mein saare terms aur inputs ke saare jodon par Python loop dheema padta hai.
