Solve a ring of `n` equations in which each involves a bead and its two neighbours.

Beads are numbered 0 to `n - 1` around a closed ring; after the last comes bead 0. Turning bead $i$ by $x_i$ (negative turns it down) changes spot $i$ by

$$\text{left}_i \cdot x_{i-1} + \text{mid}_i \cdot x_i + \text{right}_i \cdot x_{i+1} = f_i$$

The places wrap: $x_{-1}$ is $x_{n-1}$ and $x_n$ is $x_0$. With two beads, the one before and after are the **same** bead; with one bead, both are the bead itself. The coefficients then simply add up.

All three coefficients may be negative. In every row

$$|\text{mid}_i| \ge |\text{left}_i| + |\text{right}_i| + 1$$

so there is always exactly one answer.

**Write `ring_levels(left, mid, right, F)`.** `left`, `mid` and `right` are 1-D integer arrays of length `n`. `F` is an `n × k` integer array with one column $f$ of wanted changes for each of `k` photos.

**Return the `n × k` float array `X`**, one column per photo. Do not change the inputs.

`n` can be 40000: a full table does not fit in memory. The surrounding program reads the cases and prints the results.
