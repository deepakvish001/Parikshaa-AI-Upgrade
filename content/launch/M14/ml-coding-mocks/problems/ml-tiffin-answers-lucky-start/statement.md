Group weighted answers into `k` groups: draw the starting centres from given random numbers, then run the loop.

**Write `group_answers(x, w, u, limit)`.** `x` `(n, d)`: answers; `w[i]`: homes that gave row `i` (may be 0); `u` holds `k` numbers `u[0], ..., u[k-1]`, each from 0, up to but not including 1; make `k` groups.

**Draw starts.** For draw `j`, row `i` has chance number $a_i$:

- first draw: $a_i = w_i$;
- later: $a_i = w_i \cdot D_i^2$, $D_i^2$ the squared distance to the **nearest** centre drawn so far.

With $A = \sum_i a_i$, take the smallest `i` with $a_0 + a_1 + \dots + a_i > u_j \cdot A$; if $A = 0$, row 0. That row is centre `j`. Compare sums without dividing, so they are exact.

**Loop.** One round:

1. Each row picks the centre with the smallest squared distance; within $10^{-6}$ of the smallest is equal, smallest centre number wins.
2. If not the first round and no pick changed, stop (this round counts).
3. Each centre moves to $\sum w_i x_i / \sum w_i$ over its rows. With total weight 0 or no rows, it stays.

Also stop after `limit` rounds.

**Return five things:** the `k` drawn row numbers, every row's last pick, the final centres `(k, d)`, the number of rounds, and the **spread** $\sum_i w_i \|x_i - c_i\|^2 / \sum_i w_i$, $c_i$ being the final place of row `i`'s centre. Do not change the inputs.
