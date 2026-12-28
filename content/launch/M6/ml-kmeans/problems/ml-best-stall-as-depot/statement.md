In a city of straight crossing streets, `k` of the `n` tea stalls also serve as depots. Going from stall $i$ to stall $j$ costs

$$D_{ij} = |x_i - x_j| + |y_i - y_j|$$

Every stall uses its nearest depot, so the bill of a set of depots $M$ is

$$\text{bill}(M) = \sum_{i=1}^{n} \min_{m \in M} D_{im}$$

The company can afford **one swap**: close one depot and open another at a stall that is not a depot now. After the swap every stall again uses its nearest depot.

**Write `best_swap(stalls, depots)`.** `stalls` is an integer array of shape `(n, 2)`. `depots` holds the `k` different indices of the stalls that are depots now. Return three whole numbers: the **position** in `depots` of the one to close (0 to `k - 1`), the **index** of the stall to open, and the bill after the swap.

- Look at all pairs and take the one with the smallest bill. On a tie take the smallest position, then the smallest stall index.
- If no swap makes the bill strictly smaller than it is now, return `-1`, `-1` and the present bill.

Do not change the inputs.
