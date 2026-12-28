A river ferry company counts passengers: one row for each day, one column for each sailing. To save space it keeps only `k` patterns of the table and rebuilds the table from them when it is needed.

What should happen: every sailing's average is worked out; the differences from the averages are replaced by the **closest** table that can be made from only `k` patterns (a table of rank at most `k`, with the smallest sum of squared misses); and the result is a table of passenger counts again.

The company also wants the **typical miss** between the true table $X$ and the rebuilt one $R$, both of shape $(n, d)$:

$$\text{miss} = \sqrt{\frac{1}{n \, d} \sum_{i=1}^{n} \sum_{j=1}^{d} (X_{ij} - R_{ij})^2}$$

**The program in the starter is broken.** The staff noticed this:

- With `k = 0` it returns zeros. It should return the average of each sailing, on every day.
- With 3 days and 5 sailings the table it returns has only 3 columns.
- With at least as many days as sailings the shape is right, but even when all patterns are kept the numbers do not come back.

**Repair `rebuild(X, k)`.** `X` is a 2-D float array. Return the rebuilt table, shape $(n, d)$, and the typical miss. Do not change `X`. In every test the answer is unique: patterns number `k` and `k + 1` are never equally strong, unless both are empty.

The program around your function reads the cases and prints the results.
