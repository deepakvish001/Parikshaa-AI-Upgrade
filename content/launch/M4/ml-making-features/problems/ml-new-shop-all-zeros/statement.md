Repair `scale_both(old, new)`, which turns each column of a shop table (floor area, helpers, bills a day) into **steps from the usual**:

$$z = \frac{x - \mu}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}$$

Here $x$ is a value, $\mu$ is the mean of $n$ values of its column and $\sigma$ is their spread (divide by $n$, not by $n - 1$).

`old` holds the shops run for years and `new` the shops opened this month. The code runs without an error and the old table comes out right, but:

- When only one shop is new, its whole row is `0`.
- A new shop with exactly the same facts as an old shop gets other numbers than that old shop.

**Repair `scale_both(old, new)`.** Both inputs are 2-D float arrays with the same columns. A right answer keeps three promises:

- In the old table every column has mean 0 and spread 1.
- Inside a column one rule turns values into steps: equal values get equal steps, in both tables.
- If a column holds one single value in all old shops, its spread is 0; use `1` in place of that spread, in both tables.

**Return the two new tables**, old first. Do not change the inputs.
