A kirana chain keeps a table with one row a shop and one column a fact: floor area, helpers, bills a day. Different facts have very different sizes, so a program turns each column into **steps from the usual**:

$$z = \frac{x - \mu}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}$$

Here $x$ is a value, $\mu$ is the mean of $n$ values of its column and $\sigma$ is their spread (divide by $n$, not by $n - 1$).

`scale_both(old, new)` gets the shops the chain has run for years and the shops that opened this month, and returns both tables in steps. The code in the editor runs without an error, and the old table comes out right. But the team sees two strange things:

- When only one shop is new, its whole row is `0`.
- A new shop with exactly the same facts as an old shop gets other numbers than that old shop.

**Repair `scale_both(old, new)`.** Both inputs are 2-D float arrays with the same columns. A right answer keeps three promises:

- In the old table every column has mean 0 and spread 1.
- Inside a column one rule turns values into steps: equal values get equal steps, in both tables.
- If a column holds one single value in all old shops, its spread is 0; use `1` in place of that spread, in both tables.

Return the two new tables, old first. Do not change the inputs.
