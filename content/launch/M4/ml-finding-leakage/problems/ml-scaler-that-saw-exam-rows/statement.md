Measure how much the scaled **test** rows change when the scaler also learns from the test rows.

A scaler learns two numbers for a column from some rows: the mean $\mu$ and the spread $\sigma$, where $r$ is the number of those rows:

$$\mu = \frac{1}{r} \sum_{i=1}^{r} x_i, \qquad \sigma = \sqrt{\frac{1}{r} \sum_{i=1}^{r} (x_i - \mu)^2}$$

A value $x$ then becomes $z = (x - \mu) / \sigma$. If all the values the scaler learns from are **equal** in a column, it uses $\sigma = 1$ for that column.

The test rows are scaled twice:

- Asha's scaler learns from the train rows only;
- Bharat's scaler learns from all rows, train and test together.

For a column $j$ the shift is the largest distance between their results over the test rows:

$$\text{shift}_j = \max_{i \in \text{test}} |z^{Asha}_{ij} - z^{Bharat}_{ij}|$$

**Write `scaler_shift(train, test)`.** Both are 2-D float arrays with the same number of columns (one row per student). **Return a 1-D array** with the shift of every column. Do not change the inputs.
