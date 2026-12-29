A policy draws Gaussian numbers and squashes them with `tanh` into a range. Compute the log density of the played action and its gradients.

**Write `shot_odds(raw, mean, rho, half, low, high)`.** `raw` (the numbers $u_j$), `mean`, `rho` are `(n, d)`, one row per shot; `half` holds the `d` bounds $h_j$.

Each $u_j$ comes from a normal with mean $\mu_j$ and spread $\sigma_j$, independently, and the action is

$$x_j = h_j \cdot \tanh(u_j)$$

$\rho_j$ is first clipped to `low`..`high`, then

$$\sigma_j = \exp(\text{clip}(\rho_j))$$

We need $\log p(x)$, the natural log of the probability **density of the played action** $x = (x_1, \ldots, x_d)$, not of the raw numbers.

**Return three arrays:**

1. $\log p(x)$ per shot, length `n`;
2. its derivative by every $\mu_j$, `(n, d)`;
3. its derivative by every $\rho_j$, `(n, d)`.

The action $x$ stays fixed while $\mu$ and $\rho$ move. A $\rho_j$ strictly outside the range has derivative 0; exactly at `low` or `high` counts as inside. Everything must be right and finite even when $u_j$ is in the hundreds. Do not change the inputs.
