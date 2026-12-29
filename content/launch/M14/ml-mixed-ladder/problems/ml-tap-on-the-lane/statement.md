Place one water tap on a line to minimise the carrying cost of all houses plus a digging cost.

**Write `tap_spot(b, w, a, c)`.** `b` and `w` are 1-D float arrays of length `n`, in no special order: house $i$ is at $b_i$ and carries $w_i$ buckets. The main pipe ends at $a$, and $c$ is above 0, so $c > 0$.

$$\text{cost}(x) = \sum_{i=1}^{n} w_i |x - b_i| + \frac{c}{2} (x - a)^2$$

**Return the place `x` with the smallest cost, and that cost.** The tap may be **at any real position**, including between or outside all houses. Houses may share a position. There is always exactly one best place. Do not change the inputs.
