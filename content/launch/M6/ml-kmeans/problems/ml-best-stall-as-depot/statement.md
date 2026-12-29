Find the one depot swap that lowers the total travel bill the most.

`k` of the `n` stalls are depots. With street distance

$$D_{ij} = |x_i - x_j| + |y_i - y_j|$$

every stall uses its nearest depot, so the bill of depot set $M$ is

$$\text{bill}(M) = \sum_{i=1}^{n} \min_{m \in M} D_{im}$$

**One swap** closes one depot and opens another at a stall that is not a depot now.

**Write `best_swap(stalls, depots)`.** `stalls` is an integer array of shape `(n, 2)`; `depots` holds the `k` different indices of current depots. **Return three whole numbers:** the **position** in `depots` of the one to close (0 to `k - 1`), the **index** of the stall to open, and the bill after the swap.

- Take the pair with the smallest bill. On a tie, the smallest position, then the smallest stall index.
- If no swap makes the bill strictly smaller, return `-1`, `-1` and the present bill.

Do not change the inputs.
