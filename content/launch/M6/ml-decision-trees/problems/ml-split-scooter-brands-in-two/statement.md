A scooter repair shop has a list of past repairs: the **brand** (a number from `0` to `k-1`) and the **cost** in rupees. The owner wants two counters. Every brand goes, whole, to one of them, and each counter gets at least one brand. The costs inside a counter should be as alike as possible.

Let $V$ be the variance of all $n$ costs (divide by $n$, not by $n-1$). Let the counters hold $n_A$ and $n_B$ repairs, with variances $V_{A}$ and $V_{B}$. The **fall** is

$$\text{fall} = V - \frac{n_A}{n} V_A - \frac{n_B}{n} V_B$$

**Write `split_brands(brand, cost, k)`.** `brand` and `cost` are 1-D integer arrays of length $n$. Find the division with the largest fall. Return two things: the brands of the **cheap counter** (the one whose mean cost is smaller) in rising order, and the fall.

- A brand with no repair in the list belongs to no counter and is never returned.
- Falls closer than `1e-9` count as equal. Among divisions as good as the best, take the one with the **fewest brands** in the cheap counter.
- If only one brand is in the list, or the best fall is below `1e-9`, return an empty list and `0.0`.

Do not change the inputs. The program around your function reads the cases and prints the results.
