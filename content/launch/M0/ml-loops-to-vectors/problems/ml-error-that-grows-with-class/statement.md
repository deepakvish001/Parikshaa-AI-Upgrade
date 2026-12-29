Repair `mean_squared_error(guess, truth)` so that it returns the mean squared error, one number, for every class size.

$$E = \frac{1}{n}\sum_{i=1}^{n} (g_i - y_i)^2$$

Here $g_i$ is the guessed mark of child $i$, $y_i$ is the true mark, and there are `n` children. Perfect guesses give 0.

The function in your editor never stops with an error message, but:

- With one child the answer is right.
- With three children, guesses `10 20 30` and true marks `10 20 30` give `133.333333`. It should be `0`.
- When all children have the same guess and the same true mark, the answer is right again.

**Find the bug and repair the function.**

- `guess` has shape `(n, 1)`, because the guessing program gives a table with one column.
- `truth` has shape `(n,)`, a plain list of numbers.

The surrounding program is right: do not change it.
