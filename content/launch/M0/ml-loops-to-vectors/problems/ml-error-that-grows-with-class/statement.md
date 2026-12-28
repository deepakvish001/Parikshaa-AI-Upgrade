**Find the bug.** A program guesses each child's marks before the exam. After the exam we want one number that says how wrong the guesses were, the **mean squared error**: for each child take guess minus truth, square it, and take the average over all `n` children.

$$E = \frac{1}{n}\sum_{i=1}^{n} (g_i - y_i)^2$$

Here $g_i$ is the guess for child $i$ and $y_i$ is the true mark of child $i$. Perfect guesses give 0.

Someone has already written `mean_squared_error(guess, truth)`; it is in your editor. It never stops with an error message. But look at what it does:

- With one child in the class the answer is right.
- With a class of three, the guesses `10 20 30` and the true marks `10 20 30` give `133.333333`. It should be `0`.
- When all children have the same guess and the same true mark, the answer is right again.

**Repair `mean_squared_error(guess, truth)`** so that it returns the mean squared error, one number, for every class. `guess` is an array of shape `(n, 1)`, because the guessing program gives a table with one column. `truth` is an array of shape `(n,)`, a plain list of numbers. The program around the function is right: do not change it.
