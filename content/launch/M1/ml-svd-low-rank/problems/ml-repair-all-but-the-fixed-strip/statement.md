A map office keeps the heights of a valley in a table `A` with `m` rows and `n` columns. It wants to replace the table by one that is easy to store: a sum of at most `k` tables of the form (one column) times (one row). Call such a table **simple**.

But the first `p` columns are printed and sold already. **They must stay exactly as they are.** Only the other `n - p` columns may change.

Not all rows matter the same. Row $i$ has a care number $w_i$, large where a road runs. If the right part $R$ of the table becomes $S$, the damage is

$$\text{damage} = \sum_{i=1}^{m} w_i \sum_{j} (R_{ij} - S_{ij})^2$$

**Write `repair_map(A, p, k, w)`.** Find the right part $S$, an `(m, n - p)` array, such that the whole table, the sold strip followed by $S$, is simple and the damage is as small as possible. Return $S$ and the damage. If the sold strip alone is not simple, no repair exists: return `None`.

Columns of the strip may repeat or be mixes of each other.
