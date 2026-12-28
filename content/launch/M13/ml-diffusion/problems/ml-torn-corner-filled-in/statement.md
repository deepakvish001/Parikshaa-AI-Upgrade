One corner of an old photo is torn off. A diffusion model was trained on whole photos only, and it must now fill the hole so that it fits the part that is left. The studio makes `B` tries at once.

**The days.** On day $t$, from 1 to `T`, noise $z$ is added to a photo: $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. With $\alpha_t = 1 - \beta_t$ and $\bar\alpha_t = \alpha_1 \cdots \alpha_t$, $\bar\alpha_0 = 1$, a clean photo $c$ is on day $t$ like $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$. Day 0 is the clean photo. Every $z$ is a fresh row of normal noise.

**Moves.** The tries begin on day `T` as `noise[0]`. Every move, down or up, uses the next block of `noise` as its $z$.

- **Down**, from day $t$ to $t - 1$. The **torn** pixels get, with $e$ = `guess(x, t)` asked for the whole picture,

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  The **known** pixels get what the old photo itself looks like, with the noise $z$, on the day the move arrives at.
- **Up**, from day $m$ to $m + J$ in **one** move with one $z$, for all pixels, known and torn. The new picture is $p \cdot x + q \cdot z$ with $p, q > 0$, and it must follow exactly the same law as `J` single days of added noise one after the other. Finding $p$ and $q$ is your job.

**The timetable.** One pass leaves a corner that does not fit, so the way is walked again in pieces. Whenever a down move arrives at a day $m$ that is a multiple of `J`, with $m \ge J$ and $m + J \le T$, and fewer than `R - 1` up moves have started from day $m$ so far, the next move is up from $m$. Otherwise the next move is down. The walk ends on day 0.

**Write `fill_corner(photo, known, beta, J, R, guess, noise)`.** `photo` has shape `(D,)`; its values at torn pixels mean nothing. `known` is a boolean array `(D,)`, `beta` has shape `(T,)` and starts with day 1, and `noise` has shape `(M, B, D)`: one block for the start and one for each move, exactly as many as are needed. `guess(x, t)` takes a `(B, D)` array and a day and returns a `(B, D)` array. Return the `B` pictures on day 0, shape `(B, D)`, and how often `guess` was asked. Do not change the inputs.
