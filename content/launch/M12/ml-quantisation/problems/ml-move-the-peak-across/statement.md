Balance the peaks of activations and weights channel by channel with powers of two, so a huge peak in one channel does not spoil the shared scales.

In channel `j` the largest activation has size $a_j$ and the largest weight size $w_j$. All activations share one scale and all weights one scale. Pick a whole number $k_j$ per channel, divide its activations by $2^{k_j}$ and multiply its weights by $2^{k_j}$. The product stays the same, but the peaks move:

$$P = \max_j \frac{a_j}{2^{k_j}}$$

$$Q = \max_j w_j \cdot 2^{k_j}$$

Every $k_j$ must be from `-E` to `E`. The smaller $P \cdot Q$ is, the better. Find three things, in this order:

1. the smallest possible $P \cdot Q$;
2. among all choices that reach it, the smallest possible $P$;
3. among all choices that reach both, the smallest possible sum of $|k_j|$ over all channels.

**Write `move_peaks(a, w, E)`.** `a` and `w` are 1-D `int64` arrays of the same length `n`. Return the product, `P` and the sum. Do not change the inputs. Dividing or multiplying by a power of two is exact in floats here, so equal values really are equal.
