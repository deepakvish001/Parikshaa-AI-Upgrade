A training run plans its rate like a day of cycling: one climb, then a long ride down that ends far below the starting point. The momentum does the opposite: it is low where the rate is high.

The steps are numbered $0, 1, \ldots, T-1$ with $T$ = `total`. Step $P$ = `peak` is the top of the hill. Every part of the ride is the same smooth glide from a value $a$ to a value $b$:

$$g(a, b, f) = b + (a - b) \cdot \frac{1 + \cos(\pi f)}{2}$$

Here $f$ is the part of the way already done: $0$ at the first step of the glide, $1$ at its last step.

- `start = top / start_div` and `end = start / end_div`.
- **Up**, steps $0$ to $P$: the rate glides from `start` to `top`, the momentum from `high` to `low`.
- **Down**, steps $P$ to $T-1$: the rate glides from `top` to `end`, the momentum from `low` back to `high`.

The program in the editor should do this, but its log shows two problems. The last step does not have the rate `end`. And the loss jumps in the very step after the top, although the rate there has hardly changed.

**Find the two mistakes and repair `one_hill(top, total, peak, start_div, end_div, high, low, asked)`.** `asked` is a 1-D integer array of step numbers, in any order, with repeats. Return two float arrays of the same length: the rates and the momenta of those steps.

Rates are counted in units of $10^{-4}$, so `top = 30` means 0.003. Nothing has to be converted.
