Two flocks of birds sit in a field. Before we decide to treat them as one flock, we ask how far apart they are. There are four common answers.

Flock $A$ has $n$ birds and flock $B$ has $m$ birds. $d(a, b)$ is the ordinary straight-line distance between bird $a$ and bird $b$.

- **single**: the smallest $d(a, b)$ over all pairs with $a$ in $A$ and $b$ in $B$
- **complete**: the largest $d(a, b)$ over all those pairs
- **average**: the mean of $d(a, b)$ over all $n \cdot m$ pairs
- **Ward**: how much the total squared spread grows when the flocks become one

For Ward, let $\bar{a}$ and $\bar{b}$ be the mean points of the flocks. The growth is

$$\text{ward} = \frac{n \cdot m}{n + m} \cdot \|\bar{a} - \bar{b}\|^2$$

No square root is taken of it.

**Write `four_gaps(A, B)`.** `A` has shape `(n, d)` and `B` has shape `(m, d)`: one row for each bird, one column for each coordinate. Return the four numbers in the order single, complete, average, Ward. Do not change the inputs.

The program around your function reads the cases and prints the results.
