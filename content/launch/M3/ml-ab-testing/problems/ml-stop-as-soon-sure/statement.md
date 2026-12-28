A food app runs many small trials at once. In each trial visitors come one after the other and each one orders (1) or does not (0). Two stories are possible in a trial: the order rate is still the old one, $p$, or it is the new one, $q$. The team wants to stop each trial as soon as the visitors make one story clear.

After every visitor the **score** is

$$S = \log \frac{\text{chance of all answers so far, if the rate is } q}{\text{chance of all answers so far, if the rate is } p}$$

with the natural logarithm; visitors are independent. The trial ends at the **first** visitor after whom

- $S \ge \log\frac{1 - \beta}{\alpha}$: the verdict is `new`, or
- $S \le \log\frac{\beta}{1 - \alpha}$: the verdict is `old`.

What visitors do after that no longer matters. If neither happens, the verdict is `open` and the trial ends at its last visitor.

**Write `first_sure(orders, p, q, alpha, beta)`.** `orders` is an integer array of shape `(E, T)`, one trial in each row. Trials have different lengths: after the last visitor of a trial its row is filled with `-1`. `p` and `q` are float arrays of shape `(E,)`; `alpha` and `beta` are numbers. Return three arrays of length `E`: the verdict (1 for `new`, -1 for `old`, 0 for `open`), the number of visitors used, and the score at that moment.
