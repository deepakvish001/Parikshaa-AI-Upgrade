Compute GAE advantages for `N` robots, treating real trip ends and time-limit cuts differently.

**Write `blend(rewards, values, tail, done, cut, boot, gamma, lam)`.** `rewards` and `values` are `(T, N)`: in row `t`, robot `i` earned `rewards[t, i]`, and `values[t, i]` is the critic's $V_{t,i}$. A trip ending in row $t$ starts a **new trip** in row $t+1$. `tail[i]` is the value of where robot $i$ stands after the last row.

- **Delivered** (`done[t, i] = 1`): what follows is worth 0.
- **Shift bell** (`cut[t, i] = 1`): the road had more to give; the value of where it stood is `boot[t, i]`.
- If both are 1, it was delivered: ignore `boot`.

$N_{t,i}$, the worth of what follows: 0 after delivery, `boot[t, i]` after the bell, else the next row's value in the column (`tail[i]` after the last row). Then

$$\delta_{t,i} = r_{t,i} + \gamma \cdot N_{t,i} - V_{t,i}$$

$$A_{t,i} = \sum_{u=t}^{e} (\gamma \lambda)^{u-t} \cdot \delta_{u,i}$$

where $e$ is the last row of the same trip in the table.

**Return the `(T, N)` advantages $A$, and an array of length `N` with each robot's mean critic target $A_{t,i} + V_{t,i}$ over the rows.** Do not change the inputs.
