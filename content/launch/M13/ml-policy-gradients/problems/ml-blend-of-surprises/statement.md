`N` delivery robots drive through a colony at the same time, and all of them write into one table with `T` rows, one a step. In row $t$ robot $i$ earned `rewards[t, i]`, and `values[t, i]` is what the critic expected of the place it stood on, $V_{t,i}$. A robot whose trip ends in row $t$ starts a **new trip** in row $t+1$ of the same column.

A trip can end in two ways, and they are not the same:

- **Delivered** (`done[t, i] = 1`): nothing more can be earned after it. What follows is worth 0.
- **Shift bell** (`cut[t, i] = 1`): the robot is only called back in the middle of its way. The road had more to give: the critic's value of the place where it stood when the bell rang is `boot[t, i]`.
- If both are 1 in the same cell, the parcel was delivered: `boot` is ignored.

Let $N_{t,i}$ be the worth of what follows: 0 after a delivery, `boot[t, i]` after the bell, otherwise the value in the next row of the column. After the last row comes `tail[i]`, the value of the place where robot $i$ stands now. The **surprise** of a step is

$$\delta_{t,i} = r_{t,i} + \gamma \cdot N_{t,i} - V_{t,i}$$

The **praise** of a step blends the surprises from it to the last row $e$ of the same trip in the table:

$$A_{t,i} = \sum_{u=t}^{e} (\gamma \lambda)^{u-t} \cdot \delta_{u,i}$$

**Write `blend(rewards, values, tail, done, cut, boot, gamma, lam)`.** Return the `(T, N)` array of the praise, and an array of length `N` with the mean over the rows of each robot's critic targets, $A_{t,i} + V_{t,i}$. Do not change the inputs.
