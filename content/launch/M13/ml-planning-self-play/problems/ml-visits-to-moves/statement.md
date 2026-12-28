Teen Kone is a small board game from the school fair, with `A` possible moves. A program looks ahead before each move. It starts from a first guess for every move, and it counts how often it looked into each one. Two steps at the top of its search are yours, for `B` boards at once.

**Before the search: mix noise into the guess.** So that the program also tries moves it does not trust, the guess is mixed with noise. Only the legal moves count:

- Set `prior` to 0 at the illegal moves and divide by the sum, so that each board's row adds up to 1. If the sum is 0, give every legal move of the board the same share. Call this $P$.
- Do exactly the same with `noise`. Call this $D$.
- The mixed guess is

$$M = (1 - \varepsilon) \cdot P + \varepsilon \cdot D$$

**After the search: turn the looks into chances.** With $N_a$ looks into move $a$ and the board's own temperature $\tau$, the chance of move $a$ is

$$\pi_a = \frac{N_a^{1 / \tau}}{\sum_{b} N_b^{1 / \tau}}$$

- When $\tau = 0$, the moves with the **most looks** share the chance equally, and all others get 0.
- A move with 0 looks always gets 0. But if no move of the board was looked at, $\pi$ is that board's row of $M$.

The temperature can be as small as `0.0001` and the looks as many as a million, and the answer must still be right.

**Write `root_policy(prior, noise, legal, visits, eps, tau)`.** The first four have shape `(B, A)`; `legal` holds 0 and 1, `tau` has shape `(B,)` and `eps` is one number. Return `M` and $\pi$, both of shape `(B, A)`. Do not change the inputs.
