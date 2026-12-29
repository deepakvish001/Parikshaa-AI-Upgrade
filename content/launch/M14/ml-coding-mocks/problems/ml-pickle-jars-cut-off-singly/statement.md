Repair `best_cut(x, y, kinds)`, the first cut of a classification tree. It loves cutting off a single jar, and counting both sides of its threshold by hand gives another score. There may be more than one fault. The ready function `mix` is right.

**What it should do.** `x` is a float array `(n, d)`; `y` holds kinds, from 0, up to `kinds - 1`. With share $p_j$ of kind $j$, a group's mix is

$$G = 1 - \sum_{j} p_j^2$$

A cut `(c, h)` sends a jar left when column `c` is at most `h`, else right:

$$\text{score} = \frac{n_L G_L + n_R G_R}{n}$$

**Smaller is better.** `h` must be exactly halfway between two **different** neighbouring values of sorted column `c`. Scores within `0.000000001` are equal; smallest column, then smallest `h` wins. If no cut is possible, return `-1, 0.0` and the mix of all jars.

**Return the column (from 0), the threshold and the score.** Do not change the inputs.
