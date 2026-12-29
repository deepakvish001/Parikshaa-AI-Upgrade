Give every channel of every photo its own gate, computed from the channel averages.

`maps` is $(N, C, H, W)$. **Each photo gets its own gates:**

1. $z_c$ is the mean of all $H \cdot W$ numbers of channel $c$.
2. A narrow layer with $r$ outputs: $h = \max(0, \; W_1 z + b_1)$.
3. Back to $C$ numbers: $u = W_2 h + b_2$.
4. The gate of channel $c$:

$$g_c = \frac{1}{1 + e^{-u_c}}$$

Every number of channel $c$ is multiplied by $g_c$. `W1` is $(r, C)$, `W2` $(C, r)$, `b1` has $r$ numbers, `b2` has $C$.

Also report how closed the gates of a photo are ($\ln$ natural log):

$$\text{shut} = -\frac{1}{C} \sum_{c} \ln g_c$$

**Write `turn_knobs(maps, W1, b1, W2, b2)`.** Return the new maps, shaped like `maps`, and `shut`, shape $(N,)$. Do not change the inputs.

$u_c$ can be billions and more on both sides of 0. The true `shut` is always finite, and your answer must be too.
