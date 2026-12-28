A studio trains a model to restore old photos. Every training photo is spoiled up to its own day `t`, and the easy days with little noise drown the hard ones. The studio wants one fair rule for all days.

**The schedule.** There are `T` days. With a small shift $s$ (`shift`)

$$f(t) = \cos^2\left(\frac{t/T + s}{1 + s} \cdot \frac{\pi}{2}\right), \quad \beta_t = \min\left(1 - \frac{f(t)}{f(t-1)},\ \text{top}\right)$$

for $t = 1, \ldots, T$. The share of the clean photo left on day $t$ is $\bar\alpha_t = (1-\beta_1)(1-\beta_2) \cdots (1-\beta_t)$. The signal-to-noise ratio of the day is

$$\text{SNR}_t = \frac{\bar\alpha_t}{1 - \bar\alpha_t}$$

**The rule.** The loss of one photo is $\min(\text{SNR}_t, \gamma)$ times the mean squared error of its **clean photo** guess; $\gamma$ is `cap`. The mean is over the photo's `D` numbers. The loss of the batch is the plain mean over its `N` photos.

But the model may answer in another form. With $c$ the clean photo and $e$ the noise, a spoiled photo is $x = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$, and `kind` says what the model guesses: `0` the noise $e$, `1` the clean photo $c$, `2` the velocity $v = \sqrt{\bar\alpha_t}\, e - \sqrt{1 - \bar\alpha_t}\, c$. Since $x$ is known, any such guess is also a guess of the clean photo. You get only the guesses and the true values **in the form of `kind`**, not `x`. Find the weight of each photo by which its mean squared error in this form must be multiplied, so that its loss is the same as in the rule.

**Write `fair_loss(T, shift, top, cap, kind, days, guess, truth)`.** `days` is an integer array of shape `(N,)`; `guess` and `truth` have shape `(N, D)`. Return the array of `N` weights and the loss of the batch. Do not change the inputs.
