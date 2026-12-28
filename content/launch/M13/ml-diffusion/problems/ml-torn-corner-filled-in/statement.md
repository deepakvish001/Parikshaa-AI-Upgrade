One corner of an old photo is torn off. A diffusion model trained on whole photos only must fill it. We make `B` tries at once.

**The days.** Day 0 is the clean photo. Each day $t$ from 1 to `T` adds fresh normal noise $z$: $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. With $\alpha_t = 1 - \beta_t$, $\bar\alpha_t = \alpha_1 \cdots \alpha_t$ and $\bar\alpha_0 = 1$, a clean photo $c$ looks on day $t$ like $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$.

**Moves.** The tries $x$ start on day `T` as `noise[0]`. Every move, down or up, uses the next block of `noise` as $z$.

- **Down**, from day $t$ to $t - 1$. With the model's noise guess $e$ = `guess(x, t)`, the **torn** pixels become

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  The **known** pixels become the old photo as it looks, with this $z$, on the day the move arrives at.
- **Up**, from day $m$ to $m + J$ in **one** move. All pixels become $p \cdot x + q \cdot z$ with $p, q > 0$, which must follow the same law as `J` single days of added noise. Find $p$ and $q$.

**The timetable.** After a down move to day $m$, the next move is up if $m$ is a positive multiple of `J`, $m + J \le T$, and fewer than `R - 1` up moves have started from day $m$ so far. In all other cases it is down. The walk ends on day 0.

**Write `fill_corner(photo, known, beta, J, R, guess, noise)`.** `photo` has shape `(D,)`; ignore its torn pixels. `known` is boolean, shape `(D,)`. `beta` has shape `(T,)`, day 1 first. `noise` has shape `(M, B, D)`: one block for the start and one for each move. `guess` takes the whole `(B, D)` array $x$ and a day, and returns a `(B, D)` array. Return the tries on day 0, shape `(B, D)`, and how often `guess` was asked. Do not change the inputs.
