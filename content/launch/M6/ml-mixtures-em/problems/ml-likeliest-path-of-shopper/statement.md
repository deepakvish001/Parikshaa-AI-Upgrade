A supermarket has `S` corners. A shopper is in one corner each minute, and her phone hears one of `M` beacons. The beacon it hears is often the one of a corner nearby, so the readings alone do not tell where she was.

The likeliest path has the largest product of chances. The shop stores each chance $p$ as a whole number, its **cost** $-1000 \log p$ rounded, and `-1` stands for a chance of 0. So a product of chances is now a sum of costs, and the likeliest path is the cheapest one:

$$\text{cost}(z) = \text{start}[z_1] + \text{see}[z_1][o_1] + \sum_{t=2}^{n} \left( \text{move}[z_{t-1}][z_t] + \text{see}[z_t][o_t] \right)$$

- `start[i]`: the cost of being in corner `i` in the first minute;
- `move[i][j]`: the cost of going from corner `i` to corner `j` in one minute (`i = j` means staying);
- `see[i][b]`: the cost of hearing beacon `b` in corner `i`;
- `heard`: the `n` beacons $o_1 \ldots o_n$.

A path that uses a `-1` anywhere cannot have happened.

**Write `shopper_path(start, move, see, heard)`.** The arrays hold whole numbers, with shapes `(S,)`, `(S, S)`, `(S, M)` and `(n,)`. Return the smallest cost and the path as a list of `n` corners. If several paths cost the same, return the one that comes **first in dictionary order**: the smallest corner in the first minute, then the smallest in the second minute, and so on. If no path is possible, return `-1` and an empty list. Do not change the inputs.

The program around your function reads the cases and prints the results.
