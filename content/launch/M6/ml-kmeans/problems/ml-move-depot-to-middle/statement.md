Move every depot to the mean of the stalls it serves.

A place is a row of `d` whole numbers. With $S_j$ the stalls of depot $j$ and $|S_j|$ their count:

$$c_j = \frac{1}{|S_j|} \sum_{i \in S_j} x_i$$

Here $x_i$ is the row of stall $i$. A depot with **no stall stays exactly where it was**.

**Write `move_depots(stalls, owner, depots)`.** `stalls` is a whole-number array of shape `(n, d)`. `owner` has shape `(n,)`, `owner[i]` being the depot row number of stall `i`, from `0`. `depots` is a whole-number array of shape `(k, d)` with old places. **Return the new places**, shape `(k, d)`; they need not be whole numbers. Do not change the inputs.
