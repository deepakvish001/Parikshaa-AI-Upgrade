A kirana chain in Nagpur puts its prices in one table: a row for every shop, a column for every item. A price is **odd** when it lies far outside the middle half of the prices of **its own item**.

For one item, sort its $n$ prices, $x_0 \le x_1 \le \dots \le x_{n-1}$. The quartile for the share $q$ sits at the place $p = q \cdot (n - 1)$. When $p$ is not whole, go in a straight line between the two neighbours: with $j$ the whole part of $p$,

$$Q(q) = x_j + (p - j) \cdot (x_{j+1} - x_j)$$

With $Q_1 = Q(0.25)$, $Q_3 = Q(0.75)$ and a given number $k$, the two fences are

$$\text{low} = Q_1 - k \cdot (Q_3 - Q_1), \qquad \text{high} = Q_3 + k \cdot (Q_3 - Q_1)$$

A price is odd when it is **below** `low` or **above** `high`. A price equal to a fence is fine.

The editor holds a program that somebody wrote for this. It runs without an error, but the owner has two complaints:

- salt costs about Rs 20 everywhere; one shop typed Rs 90, and the list says nothing;
- for a table with one item that costs the same in every shop, all the shops are listed.

**Find the mistakes and repair `odd_prices(table, k)`.** `table` is a 2-D float array with $n$ rows and $c$ columns. Return three arrays: `low` and `high`, one number for each column, and `odd`, a table of `True` and `False` with the shape of `table`. Do not change `table`.
