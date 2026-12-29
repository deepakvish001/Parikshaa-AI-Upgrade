Find the likeliest path of a shopper through `S` corners from the beacons her phone heard, with chances given as costs.

Each chance $p$ is stored as the whole-number **cost** $-1000 \log p$ rounded; `-1` stands for chance 0. The likeliest path is the cheapest:

$$\text{cost}(z) = \text{start}[z_1] + \text{see}[z_1][o_1] + \sum_{t=2}^{n} \left( \text{move}[z_{t-1}][z_t] + \text{see}[z_t][o_t] \right)$$

- `start[i]`: cost of corner `i` in the first minute;
- `move[i][j]`: cost of going from `i` to `j` in one minute (`i = j` means staying);
- `see[i][b]`: cost of hearing beacon `b` (of `M`) in corner `i`;
- `heard`: the `n` beacons $o_1 \ldots o_n$.

A path using a `-1` anywhere cannot have happened.

**Write `shopper_path(start, move, see, heard)`.** Whole numbers, shapes `(S,)`, `(S, S)`, `(S, M)`, `(n,)`. **Return the smallest cost and the path** as a list of `n` corners. If several paths cost the same, return the one **first in dictionary order**: smallest corner in the first minute, then the second, and so on. If no path is possible, return `-1` and an empty list. Do not change the inputs.
