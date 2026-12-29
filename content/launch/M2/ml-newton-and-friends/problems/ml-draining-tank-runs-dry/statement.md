Fit three parameters of a tank model with a fixed number of Gauss-Newton steps.

The gauge at time $t$ should read

$$m(t) = c + \left( \max(0,\ r - k t) \right)^2$$

($r$: root of the starting height, $k$: rate the root falls, $c$: gauge error). With `n` readings $h_i$ at times $t_i$, minimise

$$S(r, k, c) = \sum_{i=1}^{n} \left( h_i - m(t_i) \right)^2$$

From `start`, repeat exactly `steps` times:

- At the present $(r, k, c)$ replace every $m(t_i)$ by its linearisation in $r$, $k$, $c$.
- Find the three changes that minimise the squared misses **of these linear copies**.
- Add all three in full, at once.

Where the present tank is empty, both slopes for $r$ and $k$ are 0.

**Write `fit_tank(t, h, start, steps)`.** `t`, `h` have shape `(n,)`, times in any order; `start` `(3,)` holds $r$, $k$, $c$.

**Return three things:** the final numbers `(3,)`, `steps + 1` values of $S$ (at start and after each step), and the dry time $r / k$. Do not change the inputs.

In every test each step has exactly one best change, and the final $r$, $k$ are above 0. The surrounding program reads the cases and prints the results.
