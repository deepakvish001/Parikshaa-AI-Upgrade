For each trial, stop at the first visitor where the log likelihood ratio crosses a bound.

Each visitor orders (1) or not (0); the rate is either the old $p$ or the new $q$. After every visitor the **score** is

$$S = \log \frac{\text{chance of all answers so far, if the rate is } q}{\text{chance of all answers so far, if the rate is } p}$$

(natural log; visitors independent). A trial ends at the **first** visitor after whom

- $S \ge \log\frac{1 - \beta}{\alpha}$: verdict `new`, or
- $S \le \log\frac{\beta}{1 - \alpha}$: verdict `old`.

Later visitors do not matter. If neither happens, the verdict is `open` and it ends at its last visitor.

**Write `first_sure(orders, p, q, alpha, beta)`.** `orders` is an integer array of shape `(E, T)`, one trial per row; after a trial's last visitor its row is filled with `-1`. `p`, `q` are float arrays of shape `(E,)`; `alpha`, `beta` numbers.

**Return three arrays of length `E`:** the verdict (1 `new`, -1 `old`, 0 `open`), the number of visitors used, and the score then.
