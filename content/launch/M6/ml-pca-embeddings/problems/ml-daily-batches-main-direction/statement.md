Keep the main direction of all rows seen so far, when each day's rows are deleted the same night.

Carried from night to night: `n` rows seen, `mean` of shape `(d,)`, and the **centred sums** `S` of shape `(d, d)`:

$$S_{ij} = \sum_{r=1}^{n} (x_{ri} - \text{mean}_i)(x_{rj} - \text{mean}_j)$$

Here $x_{ri}$ is column $i$ of row $r$. Before the first day `n` is 0, `mean` and `S` are zeros.

**Write `add_day(n, mean, S, day)`.** `day` has shape `(b, d)` with only the new rows. **Return five things:** the new `n`, `mean` and `S`, exactly as if all rows so far had been used together, and then

- `share`: the largest eigenvalue of the new `S` divided by the sum of its diagonal;
- `direction`: its eigenvector of length 1. Of the two signs, make positive the entry with the largest absolute value (on a tie within `0.000000001`, the first such entry).

If the diagonal of the new `S` adds up to less than `0.0000001`, all rows are equal: return `share` 0 and a `direction` of zeros. A day may have 0 rows; then `n`, `mean`, `S` stay. The first day always has a row. Do not change the inputs.
