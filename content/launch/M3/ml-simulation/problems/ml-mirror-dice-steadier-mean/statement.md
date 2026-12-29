Compare the mean and standard error of antithetic sampling with plain Monte Carlo at equal cost.

`game` turns `d` uniform numbers, from 0 to 1, into a score. Both ways cost $2m$ rounds:

- **Mirror:** for round $i$ with numbers $u_i$ and its mirror $1 - u_i$, one value
$$y_i = \frac{\text{game}(u_i) + \text{game}(1 - u_i)}{2}$$
- **Plain:** $2m$ fresh rounds, each score used as is.

The guess is the mean; its standard error is $s / \sqrt{N}$, with $N$ the number of **independent** values:

$$s = \sqrt{\frac{1}{N - 1} \sum_{i=1}^{N} (y_i - \bar{y})^2}$$

A mirrored pair counts as **one** value: $N = m$ for mirror, $N = 2m$ for plain.

**Write `mirror_and_plain(game, u, v)`.** `game` takes `(rounds, d)` and returns a 1-D array. `u` `(m, d)` is for mirror, `v` `(2m, d)` for plain.

**Return four numbers: mirror guess, its standard error, plain guess, its standard error.** Do not change the inputs.

The surrounding program reads the cases, makes `game` and prints the results.
