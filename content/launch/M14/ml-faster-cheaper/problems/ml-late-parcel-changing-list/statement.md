A parcel company guesses how many hours late a trip will be. Finished trips come in all day, customers ask for their data to be removed, a wrong number of hours is corrected, and between all this the app asks for guesses. After each event the model must be **exactly** the one learnt from the trips now on the list.

A trip is a row $x$ of `d` numbers and its hours $y$. With the trips now on the list and a fixed penalty $\lambda > 0$, let

$$A = \lambda I + \sum_i x_i x_i^\top, \quad b = \sum_i y_i x_i, \quad w = A^{-1} b$$

There is no constant term. For a new trip $x$ the app wants the **guess** $w \cdot x$ and the **strangeness** $x^\top A^{-1} x$, which is large when the model has seen little like it.

**Write the class `LiveModel`** with these methods:

- `LiveModel(d, lam)`: an empty list. Every guess is 0 then.
- `add(x, y)`: a trip joins the list. Trips are numbered 1, 2, 3, … in the order they are added; a number is never used again.
- `remove(k)`: trip number `k` leaves the list. It is on the list at that time.
- `fix(k, y)`: the hours of trip number `k` become `y`; its row stays. It is on the list at that time.
- `ask(x)`: return the guess and the strangeness. The list does not change.

`x` is a float array of shape `(d,)`. There can be 2400 events with `d = 150`, or 420 events with `d = 900`. Solving for $w$ again at each question is too slow.

The program around your class reads the events, calls the methods and prints the answers.
