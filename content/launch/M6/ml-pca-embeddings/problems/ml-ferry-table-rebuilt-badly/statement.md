Repair a compression that rebuilds a table (a row per day, a column per sailing) from only `k` patterns.

It should: take each column's average; replace the differences from the averages by the **closest** table of rank at most `k` (smallest sum of squared misses); and add the averages back. It should also give the **typical miss** between true $X$ and rebuilt $R$, both $(n, d)$:

$$\text{miss} = \sqrt{\frac{1}{n \, d} \sum_{i=1}^{n} \sum_{j=1}^{d} (X_{ij} - R_{ij})^2}$$

The starter is broken:

- With `k = 0` it returns zeros. It should return each column's average on every day.
- With 3 days and 5 sailings its table has only 3 columns.
- With at least as many days as sailings the shape is right, but even when all patterns are kept the numbers do not come back.

**Repair `rebuild(X, k)`.** `X` is a 2-D float array. **Return the rebuilt table**, shape $(n, d)$, **and the typical miss**. Do not change `X`. In every test the answer is unique: patterns `k` and `k + 1` are never equally strong, unless both are empty.
