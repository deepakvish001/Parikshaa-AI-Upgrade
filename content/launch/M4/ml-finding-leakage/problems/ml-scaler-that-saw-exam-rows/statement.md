A hostel in Wardha keeps one row of numbers for each student. A model learns from last year's students, the **train** rows. It is then judged on this year's students, the **test** rows.

Before that, every column is put on a common scale. A scaler learns two numbers for a column from some rows: the mean $\mu$ and the spread $\sigma$, where $r$ is the number of those rows:

$$\mu = \frac{1}{r} \sum_{i=1}^{r} x_i, \qquad \sigma = \sqrt{\frac{1}{r} \sum_{i=1}^{r} (x_i - \mu)^2}$$

A value $x$ then becomes $z = (x - \mu) / \sigma$. If all the values the scaler learns from are **equal** in a column, it uses $\sigma = 1$ for that column.

Two people scaled the **test** rows:

- Asha's scaler learnt from the train rows only;
- Bharat's scaler learnt from all rows, train and test together, so it had already seen the students it will be judged on.

For a column $j$ the shift is the largest distance between their results over the test rows:

$$\text{shift}_j = \max_{i \in \text{test}} |z^{Asha}_{ij} - z^{Bharat}_{ij}|$$

**Write `scaler_shift(train, test)`.** Both are 2-D float arrays with the same number of columns. Return a 1-D array with the shift of every column. Do not change the inputs.

The program around your function reads the cases and prints the results.
