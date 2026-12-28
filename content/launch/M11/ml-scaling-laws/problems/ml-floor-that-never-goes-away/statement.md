Text itself is partly a matter of chance, so even an endless model keeps some loss. A plain power law promises a loss of 0 at a huge size. A better law has a **floor** $c$:

$$\hat{y}(N) = c + a \cdot N^{-b}, \qquad c \ge 0, \; a \ge 0$$

A team trained `n` sizes. `sizes[j]` was trained `weights[j]` times, and `losses[j]` is the mean loss. The error of a law is

$$E = \sum_{j} w_j \left( y_j - c - a \cdot N_j^{-b} \right)^2$$

The exponent $b$ must come from a given list `powers`. For each $b$ in the list, the best law is the pair $c \ge 0$, $a \ge 0$ with the smallest $E$. Then compare the exponents:

- Let $E^{\star}$ be the smallest error of all. Every error within $10^{-9}$ of $E^{\star}$ counts as **equal** to it.
- If the flat law $a = 0$ is among the equal ones, choose it, and report $b = 0$.
- Otherwise choose the **smallest** $b$ among the equal ones.

**Write `find_the_floor(sizes, losses, weights, powers, big)`.** The first four are 1-D float arrays, and `powers` is rising. Return four numbers for the chosen law: $b$, the floor $c$, the predicted loss $\hat{y}(big)$ and the error $E$. Do not change the inputs.
