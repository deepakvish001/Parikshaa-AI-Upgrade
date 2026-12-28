A carrom arm picks `d` numbers for every shot, such as the angle and the power. Number $j$ must stay between $-h_j$ and $h_j$. So the arm first draws a raw number $u_j$ from a normal distribution with the mean $\mu_j$ and the spread $\sigma_j$, each number on its own, and then plays

$$x_j = h_j \cdot \tanh(u_j)$$

The network does not give $\sigma_j$ itself but a number $\rho_j$. It is first clipped to the range from `low` to `high`, and then

$$\sigma_j = \exp(\text{clip}(\rho_j))$$

To learn from a shot we need $\log p(x)$, the natural log of the probability **density of the shot that was played**, $x = (x_1, \ldots, x_d)$, and not of the raw numbers. The arm keeps $u$ in its log, since $x$ is soon rounded to the very edge.

**Write `shot_odds(raw, mean, rho, half, low, high)`.** `raw`, `mean` and `rho` have the shape `(n, d)`, one row a shot, and `half` holds the `d` numbers $h_j$. Return three arrays:

1. $\log p(x)$ of every shot, length `n`;
2. its derivative with respect to every $\mu_j$, shape `(n, d)`;
3. its derivative with respect to every $\rho_j$, shape `(n, d)`.

The played shot $x$ stays as it is while $\mu$ and $\rho$ move. A $\rho_j$ strictly outside the range has the derivative 0; exactly at `low` or `high` it counts as inside. All numbers must be right and finite even when $u_j$ is in the hundreds. Do not change the inputs.
