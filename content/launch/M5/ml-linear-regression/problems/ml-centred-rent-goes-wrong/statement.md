Repair a least-squares rent model that centres its data:

$$\text{rent} = b + w_1 x_1 + \ldots + w_d x_d$$

Here $x_1, \ldots, x_d$ are a room's clues, $w_1, \ldots, w_d$ their weights and $b$ the base rent. $b$ and the weights must make the sum of squared misses over the known rooms smallest. The program takes the average of each clue away from its column, and the average rent away from the rents. The weights it finds are right. The rest is not:

- A new room asked about **alone** always gets the average rent of the known rooms, whatever its clues are.
- The **same** new room gets another rent when other rooms are asked about together with it.
- The reported base rent $b$ is not the rent of a room whose clues are all 0.

**Repair `centred_fit(X, y, X_new)`.** `X` has shape `(n, d)` with the known rooms, `y` shape `(n,)` with their rents, and `X_new` shape `(m, d)` with the new rooms. **Return three things:** `b`, the array of `d` weights, and the array of `m` guessed rents. `b` and the weights are for the clues **as given**, not centred. Do not change the inputs.
