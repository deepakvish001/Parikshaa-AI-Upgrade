A power office measures the electricity demand of `d` areas many times a day. One measurement is one row with `d` numbers. Every night it asks: in which direction does the demand of all days so far vary the most? The rows of a day are deleted the same night, so older rows can never be read again.

Only three things are carried from night to night:

- `n`: how many rows have been seen so far;
- `mean`: the mean of each area over those rows, shape `(d,)`;
- `S`: the table of **centred sums** of those rows, shape `(d, d)`:

$$S_{ij} = \sum_{r=1}^{n} (x_{ri} - \text{mean}_i)(x_{rj} - \text{mean}_j)$$

Here $x_{ri}$ is the demand of area $i$ in row $r$. Before the first day `n` is 0, and `mean` and `S` hold only zeros.

**Write `add_day(n, mean, S, day)`.** `day` has shape `(b, d)` and holds only the new rows. Return five things: the new `n`, `mean` and `S`, exactly as if all rows so far had been used together, and then

- `share`: the largest eigenvalue of the new `S` divided by the sum of its diagonal;
- `direction`: the eigenvector of length 1 for that eigenvalue. Of the two possible signs take this one: look at the entry with the largest absolute value (on a tie within `0.000000001`, the first such entry) and make it positive.

If the diagonal of the new `S` adds up to less than `0.0000001`, all rows are equal: return `share` 0 and a `direction` of zeros.

A day may have 0 rows; then `n`, `mean` and `S` stay as they were. The first day always has a row. Do not change the inputs.
