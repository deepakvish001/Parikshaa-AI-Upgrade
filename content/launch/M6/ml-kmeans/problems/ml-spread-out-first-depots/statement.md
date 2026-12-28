A milk company must place its first `k` depots on `k` of the `n` tea stalls of a town. A stall far from every depot chosen so far should have a **bigger chance** of being the next one. The luck is given to you: `u` holds `k` whole numbers from 0 to 9999, and $u_j$ stands for the fraction $u_j / 10000$.

1. The first depot is the stall with index $\lfloor u_0 \cdot n / 10000 \rfloor$.
2. For each next depot $j$, the weight $w_i$ of stall $i$ is its squared distance to the **nearest** depot chosen so far:

$$w_i = \min_{c \in \text{chosen}} \|x_i - x_c\|^2$$

3. Let $W$ be the sum of all weights and $C_i = w_0 + w_1 + \dots + w_i$. The next depot is the **smallest** index $i$ with

$$C_i > \frac{u_j}{10000} \cdot W$$

4. If $W = 0$, the next depot is the smallest index not chosen yet.

**Write `first_depots(stalls, k, u)`.** `stalls` is an integer array of shape `(n, d)` and `u` an integer array of length `k`. Return the `k` chosen indices in the order they were chosen, and the sum of the weights $w_i$ after all `k` depots are placed. Everything is a whole number, so compare without rounding: multiply both sides by 10000.
