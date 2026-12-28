A layer multiplies activations by weights, channel by channel. In channel `j` the largest activation has the size $a_j$ and the largest weight has the size $w_j$. All activations share one scale and all weights share one scale, so one channel with a huge peak spoils the detail of all others.

There is a way out. Pick a whole number $k_j$ for each channel, divide its activations by $2^{k_j}$ and multiply its weights by $2^{k_j}$. The product stays the same, but the peaks move:

$$P = \max_j \frac{a_j}{2^{k_j}}$$

$$Q = \max_j w_j \cdot 2^{k_j}$$

Every $k_j$ must be from `-E` to `E`, and each channel has its own. The smaller $P \cdot Q$ is, the better. Find three things, in this order:

1. the smallest possible $P \cdot Q$;
2. among all choices that reach it, the smallest possible $P$;
3. among all choices that reach both, the smallest possible sum of $|k_j|$ over all channels, because a channel that is not touched costs nothing.

**Write `move_peaks(a, w, E)`.** `a` and `w` are 1-D `int64` arrays of the same length `n`. Return the product, `P` and the sum. Do not change the inputs. Dividing or multiplying by a power of two is exact in floats here, so equal values really are equal.
