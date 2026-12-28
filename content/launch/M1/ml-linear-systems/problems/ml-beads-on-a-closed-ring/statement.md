A photographer lights small products with `n` glowing glass beads on a closed ring, numbered from 0 to `n - 1` around it. After the last bead comes bead 0 again. Under each bead lies a spot with the same number.

Bead $i$ is turned up by $x_i$ (a negative number turns it down). Spot $i$ then changes because of its own bead and the beads just before and just after it:

$$\text{left}_i \cdot x_{i-1} + \text{mid}_i \cdot x_i + \text{right}_i \cdot x_{i+1} = f_i$$

The places wrap around: $x_{-1}$ is $x_{n-1}$, and $x_n$ is $x_0$. With two beads, the one before and the one after are the **same** bead; with one bead, both are the bead itself. The numbers in front then simply add up.

Some glass takes light away, so all three numbers may be negative. In every row

$$|\text{mid}_i| \ge |\text{left}_i| + |\text{right}_i| + 1$$

and so there is always exactly one answer.

**Write `ring_levels(left, mid, right, F)`.** `left`, `mid` and `right` are 1-D integer arrays of length `n`. `F` is an `n × k` integer array with one column of wanted changes $f$ for each of `k` photos. Return the `n × k` float array `X`, one column for each photo. Do not change the inputs.

`n` can be 40000: a full table does not fit into memory. The program around your function reads the cases and prints the results.
