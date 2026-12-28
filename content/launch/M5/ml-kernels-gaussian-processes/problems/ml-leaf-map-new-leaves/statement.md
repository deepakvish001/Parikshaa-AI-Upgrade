A plant nursery measured some leaves and wants a small map of them: a few coordinates for each leaf. Later, **new** leaves arrive and must be placed on the **same** map, which may not move.

Two leaves $x$ and $z$ are compared by

$$k(x, z) = \exp(-\gamma \|x - z\|^2)$$

This number is a dot product $\phi(x) \cdot \phi(z)$ in some space of hidden features $\phi$. Let $\mu$ be the mean of $\phi$ over the $n$ **old** leaves. The map uses the directions in that hidden space along which the centred old leaves $\phi(x_i) - \mu$ spread the most.

For direction $j$, let $u_j$ be its vector of length 1. The coordinate of a leaf $x$ is

$$p_j(x) = (\phi(x) - \mu) \cdot u_j$$

and the spread is $\lambda_j$, the **sum** over the old leaves of $p_j(x_i)^2$ (a sum, not a mean).

**Write `map_leaves(old, new, gamma, k)`.** `old` has shape `(n, d)` and `new` has shape `(m, d)`. Return two arrays: the `k` largest spreads, largest first, and the coordinates of the new leaves, shape `(m, k)`. Turn each direction so that the **first old leaf** has a positive coordinate. Do not change the inputs.

The program around your function reads the cases and prints the results.
