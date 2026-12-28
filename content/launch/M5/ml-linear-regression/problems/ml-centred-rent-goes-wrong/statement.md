**Find the bug.** A hostel owner's program learns room rents from $d$ clues, such as area, floor and minutes to the station:

$$\text{rent} = b + w_1 x_1 + \ldots + w_d x_d$$

Here $x_1, \ldots, x_d$ are the clues of a room, $w_1, \ldots, w_d$ are their weights, and $b$ is the base rent. The program should choose $b$ and the weights so that the sum of squared misses over the known rooms is the smallest. The program first **centres** the data: it takes the average of each clue away from that clue's column, and the average rent away from the rents. The weights it finds this way are right. The rest is not:

- A new room that is asked about **alone** always gets the average rent of the known rooms, whatever its clues are.
- The **same** new room gets another rent when other rooms are asked about together with it.
- The base rent $b$ it reports is not the rent of a room whose clues are all 0.

**Repair `centred_fit(X, y, X_new)`.** `X` has shape `(n, d)` with the known rooms, `y` has shape `(n,)` with their rents, and `X_new` has shape `(m, d)` with the new rooms. Return three things: `b`, the array of `d` weights, and the array of `m` guessed rents. `b` and the weights are for the clues **as they are given**, not centred. Do not change the inputs.

The starter holds the broken function. You may repair it or write it again. The program around it reads the cases and prints the results, and it has no mistake.
