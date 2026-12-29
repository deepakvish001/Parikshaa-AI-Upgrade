Return the Hessian of a weighted sum of exponentials at the point `x`.

$$f(x) = \sum_{k=1}^{n} w_k \exp(a_k \cdot x)$$

$a_k$ is row $k$ of the `n` × `d` table $A$, $w_k$ the weight of that term, and $a_k \cdot x$ the dot product.

The **Hessian** $H$ is the table of second derivatives:

$$H_{ij} = \frac{\partial^2 f}{\partial x_i \, \partial x_j}$$

**Write `bend_table(A, w, x)`.** `A` is a float array of shape `(n, d)`, `w` `(n,)` and `x` `(d,)`.

**Return the Hessian, shape `(d, d)`.** A weight may be positive, negative or zero. Do not change the inputs.

The surrounding program reads the cases and prints the tables. In big tests a Python loop over all terms and input pairs is slow.
