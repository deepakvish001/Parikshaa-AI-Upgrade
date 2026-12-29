**Find the smallest possible score over all points `p`.**

- There are `n` villages on a straight road. Village `i` is at kilometre `x[i]` and has urgency `w[i]`.
- An ambulance waits at a point `p`, which can be **any real number**.
- The **risk** of village `i` is `w[i] * |x[i] - p|`.
- The score of `p` is the **sum of the `k` largest risks**. Which villages are in this group can differ for different `p`.

Write the function `bestCost(n, k, x, w)` (in Python and C: `best_cost`) that returns it as a real number.
