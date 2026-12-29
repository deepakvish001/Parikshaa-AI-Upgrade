Compute the Min-SNR weight of each photo in a diffusion batch, for a model that predicts noise, clean photo or velocity.

**Write `fair_loss(T, shift, top, cap, kind, days, guess, truth)`.** `days` is an integer array `(N,)`; `guess` and `truth` are `(N, D)`.

**Schedule**, with small shift $s$ (`shift`), for $t = 1, \ldots, T$:

$$f(t) = \cos^2\left(\frac{t/T + s}{1 + s} \cdot \frac{\pi}{2}\right), \quad \beta_t = \min\left(1 - \frac{f(t)}{f(t-1)},\ \text{top}\right)$$

$\bar\alpha_t = (1-\beta_1)(1-\beta_2) \cdots (1-\beta_t)$, and

$$\text{SNR}_t = \frac{\bar\alpha_t}{1 - \bar\alpha_t}$$

**Rule.** A photo's loss is $\min(\text{SNR}_t, \gamma)$ times the mean squared error (over its `D` numbers) of its **clean photo** guess; $\gamma$ is `cap`. The batch loss is the plain mean over `N` photos.

With clean photo $c$ and noise $e$, $x = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$. `kind` says what `guess` and `truth` hold: `0` noise $e$, `1` clean $c$, `2` velocity $v = \sqrt{\bar\alpha_t}\, e - \sqrt{1 - \bar\alpha_t}\, c$. `x` is not given. Find the weight by which each photo's mean squared error **in this form** must be multiplied to give the rule's loss.

**Return the array of `N` weights and the batch loss.** Do not change the inputs.
