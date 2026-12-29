Remove features one at a time from a linear model, refitting the rest each time.

**Write `trim_weights(X, y, cut)`.** `X` `(n, d)`, `y` length `n`, `cut` from 1 to `d`. The guess for a row is $\sum_j w_j x_j$ (no constant):

$$E(w) = \frac{1}{n} \sum_{i=1}^{n} \Big( \sum_{j=1}^{d} w_j X_{ij} - y_i \Big)^2$$

Start with the weights that make $E$ smallest. Then do `cut` **rounds**:

- For each fact still in use, imagine removing it: its weight is 0 for good and **all other weights in use are refitted** to minimise $E$. Its **rise** is the new smallest $E$ minus the smallest $E$ before the round.
- Remove the fact with the smallest rise. Rises at most `0.0000001` above the smallest are equal; remove the **smallest** fact number.

**Return three things:** the removed facts in order (from 0), the rise of each round, and the final weights (length `d`, 0 at removed facts). When all are gone, all weights are 0. Do not change the inputs.

Columns of `X` are always independent. The largest cases are too big to refit for every fact in every round.
