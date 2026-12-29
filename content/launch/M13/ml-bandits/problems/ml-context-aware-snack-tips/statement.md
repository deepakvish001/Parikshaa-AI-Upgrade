Run LinUCB: at each door suggest one of `K` snacks from the house's `d` features, while ratings arrive **late**.

**Write `tip_run(X, ratings, alpha, ridge, lag)`.** `X` has shape `(T, d)`: the vector $x_t$ of door $t$. `ratings` has shape `(T, K)`: `ratings[t, a]` is what that house would say about snack `a`. Only the rating of the suggested snack is seen.

For snack $a$, over the doors where it was suggested **and whose rating has arrived**:

$$V_a = \rho I + \sum_i x_i x_i^\top, \quad q_a = \sum_i r_i x_i, \quad \theta_a = V_a^{-1} q_a$$

$I$ is the `d` by `d` identity, $\rho$ is `ridge` > 0. With no ratings, $V_a = \rho I$ and $q_a = 0$.

At door $t$ each snack gets

$$U_a = \theta_a^\top x_t + \alpha \sqrt{x_t^\top V_a^{-1} x_t}$$

and the largest wins. Scores within `1e-9` are equal; then the **smallest snack number** wins.

**Late ratings.** Doors are numbered 1, 2, 3, … Before choosing at door $t$ you have exactly the ratings of doors $1$ to $t - 1 - \text{lag}$ (with `lag = 0`, all earlier ones). Until then a door changes **neither** $V$ **nor** $q$. After the last door, all missing ratings arrive.

**Return** the snack of every door, **counted from 0**, and an array `(K, d)` with each $\theta_a$ after all ratings are in.
