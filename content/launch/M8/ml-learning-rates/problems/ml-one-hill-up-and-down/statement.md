**Find the two mistakes** in a one-cycle schedule: the rate climbs once and then falls far below its start, while momentum is low where the rate is high.

Steps are $0, 1, \ldots, T-1$ with $T$ = `total`. Step $P$ = `peak` is the top. Every part is the same smooth glide from value $a$ to value $b$:

$$g(a, b, f) = b + (a - b) \cdot \frac{1 + \cos(\pi f)}{2}$$

where $f$ is the part of the way done: $0$ at the first step of the glide, $1$ at its last.

- `start = top / start_div` and `end = start / end_div`.
- **Up**, steps $0$ to $P$: rate glides from `start` to `top`, momentum from `high` to `low`.
- **Down**, steps $P$ to $T-1$: rate glides from `top` to `end`, momentum from `low` back to `high`.

The log of the program shows that the last step does not have rate `end`, and that the loss jumps in the step right after the top, although the rate hardly changed there.

**Repair `one_hill(top, total, peak, start_div, end_div, high, low, asked)`.** `asked` is a 1-D integer array of step numbers, in any order, with repeats. Return two float arrays of the same length: the rates and momenta of those steps.

Rates are in units of $10^{-4}$, so `top = 30` means 0.003. Convert nothing.
