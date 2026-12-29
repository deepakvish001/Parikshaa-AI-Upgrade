Predict a value `d` seconds ahead from its derivatives, for every order, and find the first order that is close enough.

At one moment we know a train's place $f_0$, speed $f_1$, and further derivatives $f_2, \dots, f_K$. The guess of order $k$ is the one polynomial in $d$ of degree at most $k$ whose value and first $k$ derivatives at $d = 0$ are $f_0, \dots, f_k$. For $k = 2$:

$$f_0 + f_1 \cdot d + \frac{f_2 \cdot d^2}{2}$$

**Write `step_by_step_guess(derivs, d, truth, tol)`.** `derivs` is a `float64` array of shape `(K+1,)` holding $f_0$ to $f_K$. `d` can be negative or 0. `truth` is the place the train was really found.

**Return two things:**

- an array of shape `(K+1,)` with the guesses of order 0, 1, …, K;
- the smallest order whose guess is at most `tol` away from `truth`, on either side, or `-1` if none.

Do not change `derivs`.
