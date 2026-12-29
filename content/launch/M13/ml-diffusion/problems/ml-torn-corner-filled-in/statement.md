Fill the torn pixels of a photo with a diffusion model, jumping back up now and then to resample (RePaint style).

**Write `fill_corner(photo, known, beta, J, R, guess, noise)`.** `photo` `(D,)` (ignore torn pixels), `known` boolean `(D,)`, `beta` `(T,)` day 1 first, `noise` `(M, B, D)`: one block for the start and one per move. `guess(x, t)` takes a `(B, D)` array and a day, returns a `(B, D)` noise guess. `B` tries run at once.

**Days.** $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. With $\alpha_t = 1 - \beta_t$, $\bar\alpha_t = \alpha_1 \cdots \alpha_t$, $\bar\alpha_0 = 1$, a clean photo $c$ looks on day $t$ like $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$.

**Moves.** $x$ starts on day `T` as `noise[0]`. Each move uses the next block of `noise` as $z$.

- **Down**, $t$ to $t - 1$, with $e$ = `guess(x, t)`. **Torn** pixels become

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  **Known** pixels become the old photo as it looks, with this $z$, on day $t - 1$.
- **Up**, $m$ to $m + J$ in **one** move. All pixels become $p \cdot x + q \cdot z$ with $p, q > 0$, following the same law as `J` single days of noise. Find $p$ and $q$.

**Timetable.** After a down move to day $m$, go up if $m$ is a positive multiple of `J`, $m + J \le T$, and fewer than `R - 1` up moves have started from day $m$ so far. Else go down. End on day 0.

**Return the tries on day 0, shape `(B, D)`, and how often `guess` was asked.** Do not change the inputs.
