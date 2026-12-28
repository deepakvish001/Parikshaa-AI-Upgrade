A metro train enters a tunnel and the signal is lost. At the last moment we knew its place, its speed (the first derivative of place), how fast the speed was changing (the second derivative), and so on. Where is the train `d` seconds later?

The guess of order 0 says "it is where it was". The guess of order 1 adds what the speed brings. Each higher order adds one more derivative. With $f_0, f_1, \dots, f_K$ for the value and its derivatives at the last moment, the guess of order $k$ is the one polynomial in $d$ of degree at most $k$ whose value and first $k$ derivatives at $d = 0$ are exactly $f_0, f_1, \dots, f_k$. For $k = 2$ it is

$$f_0 + f_1 \cdot d + \frac{f_2 \cdot d^2}{2}$$

**Write `step_by_step_guess(derivs, d, truth, tol)`.** `derivs` is a `float64` array of shape `(K+1,)` holding $f_0$ to $f_K$. `d` can be negative (looking back) or 0. `truth` is the place the train was really found at.

Return two things: an array of shape `(K+1,)` with the guesses of order 0, 1, …, K, and the smallest order whose guess is at most `tol` away from `truth`, on either side. If no order is that close, return `-1` for it. Do not change `derivs`.
