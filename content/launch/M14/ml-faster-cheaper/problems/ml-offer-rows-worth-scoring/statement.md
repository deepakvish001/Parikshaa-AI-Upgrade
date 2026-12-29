Find each customer's `k` best offers by dot product, and count how many offers a norm-ordered early-stopping scan would score.

**Write `best_offers(items, queries, k)`.** `items` `(n, d)` and `queries` `(m, d)` are integer arrays. The **score** of offer $x$ for customer $q$ is $q \cdot x = \sum_i q_i x_i$.

The scan, per customer:

- Walks offers from the **longest** row to the shortest, $\|x\| = \sqrt{\sum_i x_i^2}$; equal lengths: smaller row first.
- Keeps the `k` best scores seen; $w$ is the smallest of these.
- Before scoring the next row $x$: if it already holds `k` scores and $\|q\| \cdot \|x\| < w$, it **stops for good**. Else it scores the row.

**Return two arrays:** `best` `(m, k)`, row numbers (from 0) of the `k` best offers, best first, equal scores smaller row first; and `looked`, length `m`, rows scored per customer.

`looked` must equal exactly what the walk gives, though you need not walk row by row. When the two sides are equal, the scan goes on. The check is on exact numbers: rounded square roots can make equal sides look different. Do not change the inputs.
