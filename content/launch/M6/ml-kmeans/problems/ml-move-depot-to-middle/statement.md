Every tea stall already knows its depot. Now each depot moves to the middle of the stalls it serves, so that the milk van drives less.

A place is a row of `d` whole numbers. Let $S_j$ be the set of stalls that belong to depot $j$, and $|S_j|$ how many they are. The new place of the depot is the mean of their rows, column by column:

$$c_j = \frac{1}{|S_j|} \sum_{i \in S_j} x_i$$

Here $x_i$ is the row of stall $i$. A depot with **no stall stays exactly where it was**.

**Write `move_depots(stalls, owner, depots)`.** `stalls` is a whole-number array of shape `(n, d)`. `owner` has shape `(n,)`, and `owner[i]` is the row number of the depot of stall `i`, counted from `0`. `depots` is a whole-number array of shape `(k, d)` with the old places. Return the new places as an array of shape `(k, d)`. They need not be whole numbers. Do not change the inputs.

The program around your function reads the cases and prints the results.
