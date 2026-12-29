For `B` boards, mix noise into the move guess before a search, and turn visit counts into move chances after it.

**Write `root_policy(prior, noise, legal, visits, eps, tau)`.** The first four have shape `(B, A)`; `legal` holds 0 and 1, `tau` is `(B,)`, `eps` one number.

**Mixed guess.**

- Set `prior` to 0 at illegal moves and divide by the sum, so each row adds to 1. If the sum is 0, give every legal move an equal share. Call it $P$.
- Do exactly the same with `noise`: call it $D$.

$$M = (1 - \varepsilon) \cdot P + \varepsilon \cdot D$$

**Chances.** With $N_a$ visits of move $a$ and the board's temperature $\tau$:

$$\pi_a = \frac{N_a^{1 / \tau}}{\sum_{b} N_b^{1 / \tau}}$$

- $\tau = 0$: the moves with the **most visits** share equally, others get 0.
- A move with 0 visits gets 0. But if no move of the board was visited, $\pi$ is that board's row of $M$.

The temperature can be as small as `0.0001` and visits as many as a million; the answer must still be right.

**Return `M` and $\pi$, both `(B, A)`.** Do not change the inputs.
