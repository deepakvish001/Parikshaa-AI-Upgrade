Split brands into two counters so that costs inside each counter are as alike as possible. Every brand goes, whole, to one counter; each gets at least one.

Let $V$ be the variance of all $n$ costs (divide by $n$). With counters of $n_A$, $n_B$ repairs and variances $V_{A}$, $V_{B}$:

$$\text{fall} = V - \frac{n_A}{n} V_A - \frac{n_B}{n} V_B$$

**Write `split_brands(brand, cost, k)`.** `brand` (values `0` to `k-1`) and `cost` are 1-D integer arrays of length $n$. Find the division with the largest fall. **Return the brands of the cheap counter** (smaller mean cost) in rising order, **and the fall**.

- A brand with no repair belongs to no counter and is never returned.
- Falls closer than `1e-9` are equal. Among divisions as good as the best, take the one with the **fewest brands** in the cheap counter.
- If only one brand is in the list, or the best fall is below `1e-9`, return an empty list and `0.0`.

Do not change the inputs.
