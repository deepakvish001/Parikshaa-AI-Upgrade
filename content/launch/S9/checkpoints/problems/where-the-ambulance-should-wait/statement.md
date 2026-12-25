There are `n` villages along one straight road. Village `i` is at kilometre `x[i]` and has urgency `w[i]`. The district will keep one ambulance waiting at a point `p` of the road. `p` can be **any real number**, not only a whole kilometre.

The **risk** of village `i` is `w[i] * |x[i] - p|`. The health board does not care about all villages equally: its score for a point `p` is the **sum of the `k` largest risks**. Which villages are in this group of `k` can be different for different `p`.

**Find the smallest possible score.**

Write the function `bestCost(n, k, x, w)` (in Python and C: `best_cost`) that returns it as a real number.
