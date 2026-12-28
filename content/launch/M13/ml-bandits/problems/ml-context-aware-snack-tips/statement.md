A delivery robot in a colony suggests one of `K` snacks at every door. At door $t$ it knows `d` numbers about the house, the vector $x_t$ (children, evening or not, how spicy they like it, ...). The house's rating comes on a paper slip, and slips are **late**.

**What it knows about one snack.** Take the doors where snack $a$ was suggested **and whose slip has arrived**. With their vectors $x_i$ and ratings $r_i$,

$$V_a = \rho I + \sum_i x_i x_i^\top, \quad q_a = \sum_i r_i x_i, \quad \theta_a = V_a^{-1} q_a$$

Here $I$ is the `d` by `d` identity matrix and $\rho$ is `ridge`, a positive number. A snack without slips has $V_a = \rho I$ and $q_a = 0$.

**The choice at door $t$.** Each snack gets the score

$$U_a = \theta_a^\top x_t + \alpha \sqrt{x_t^\top V_a^{-1} x_t}$$

and the robot suggests the snack with the largest score. Scores that differ by at most `1e-9` are equal, and then the snack with the **smallest number** wins.

**Late slips.** Doors are numbered 1, 2, 3, ... Before it chooses at door $t$, the robot has exactly the slips of doors $1$ to $t - 1 - \text{lag}$. With `lag = 0` it has all earlier ones. Until a slip arrives, its door changes **neither** $V$ **nor** $q$. After the last door, all missing slips arrive.

**Write `tip_run(X, ratings, alpha, ridge, lag)`.** `X` has shape `(T, d)` and `ratings` has shape `(T, K)`: `ratings[t, a]` is what the house would say about snack `a`. The robot sees only the rating of the snack it suggested. Return the snack of every door, **counted from 0**, and an array of shape `(K, d)` with the $\theta_a$ after all slips are in. The program around your function adds 1 to the snacks and prints.
