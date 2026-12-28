Many losses in machine learning are sums of exponentials. Take one with $n$ terms and $d$ inputs:

$$f(x) = \sum_{k=1}^{n} w_k \exp(a_k \cdot x)$$

Here $a_k$ is row $k$ of a table $A$ with $n$ rows and $d$ columns, $w_k$ is the weight of that term, and $a_k \cdot x$ is the dot product of the row with the point $x$.

The **Hessian** $H$ is the table of all second derivatives. It says how each slope of $f$ changes when one input moves:

$$H_{ij} = \frac{\partial^2 f}{\partial x_i \, \partial x_j}$$

**Write `bend_table(A, w, x)`.** `A` is a float array of shape `(n, d)`, `w` has shape `(n,)` and `x` has shape `(d,)`. Return the Hessian of $f$ at the point `x`, an array of shape `(d, d)`. A weight may be positive, negative or zero. Do not change the inputs.

The program around your function reads the cases and prints the tables. In the big tests a Python loop over all terms and all pairs of inputs is slow.
