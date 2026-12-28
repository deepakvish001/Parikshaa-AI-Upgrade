A village tank waters `d` fields. On day `i` the engineer writes a plan `V[i]`: the litres she would like to give each field. After corrections some planned numbers are negative, and the plan does not add up to the water that is there.

On day `i` the tank holds exactly `B[i]` litres. The real shares `W[i]` must follow two rules:

- no share is negative,
- the shares of the day add up to exactly `B[i]`.

Among all rows that follow the rules, we want the one closest to the plan, that is, the one with the smallest

$$\sum_{j} (W_{ij} - V_{ij})^2$$

There is always exactly one such row.

**Write `share_tank(V, B)`.** `V` is a float array of shape `(m, d)` and `B` a float array of shape `(m,)`. Each day is solved on its own. Return `W`, a float array of shape `(m, d)`, with the fields in the same order as in `V`. If `B[i]` is 0, the whole row is 0. Do not change the inputs.

The program around your function reads the days and prints the shares.
