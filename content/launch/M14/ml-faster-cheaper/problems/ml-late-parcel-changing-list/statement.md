Keep a ridge regression model exactly up to date as trips are added, removed and corrected.

**Write the class `LiveModel`.** A trip is a row $x$ of `d` numbers and its hours $y$. Over the trips now on the list, with fixed $\lambda > 0$:

$$A = \lambda I + \sum_i x_i x_i^\top, \quad b = \sum_i y_i x_i, \quad w = A^{-1} b$$

No constant term. For a new trip $x$ the **guess** is $w \cdot x$ and the **strangeness** is $x^\top A^{-1} x$.

- `LiveModel(d, lam)`: empty list; every guess is 0 then.
- `add(x, y)`: a trip joins. Trips are numbered 1, 2, 3, … in order added; numbers are never reused.
- `remove(k)`: trip `k` leaves (it is on the list).
- `fix(k, y)`: trip `k` gets hours `y`, same row (it is on the list).
- `ask(x)`: return (guess, strangeness); the list does not change.

`x` is a float array `(d,)`. After each event the model must be **exactly** the one learnt from the current list.

There can be 2400 events with `d = 150`, or 420 events with `d = 900`. Solving for $w$ again at each question is too slow.
