Compute four common distances between two clusters of birds.

Flock $A$ has $n$ birds, flock $B$ has $m$, and $d(a, b)$ is the straight-line distance between birds $a$ and $b$.

- **single**: the smallest $d(a, b)$ over all pairs with $a$ in $A$, $b$ in $B$
- **complete**: the largest $d(a, b)$ over those pairs
- **average**: the mean of $d(a, b)$ over all $n \cdot m$ pairs
- **Ward**: how much the total squared spread grows when the flocks become one; with $\bar{a}$, $\bar{b}$ the mean points,

$$\text{ward} = \frac{n \cdot m}{n + m} \cdot \|\bar{a} - \bar{b}\|^2$$

No square root is taken of it.

**Write `four_gaps(A, B)`.** `A` has shape `(n, d)` and `B` shape `(m, d)`: a row per bird, a column per coordinate. **Return the four numbers** in the order single, complete, average, Ward. Do not change the inputs.
