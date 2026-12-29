Replace the right part of a table so the whole has rank at most `k`, keeping the first `p` columns unchanged.

`A` has `m` rows and `n` columns. A **simple** table is a sum of at most `k` tables of the form (one column) times (one row). The first `p` columns **must stay exactly as they are**; only the other `n - p` may change.

Row $i$ has a care weight $w_i$. If the right part $R$ becomes $S$, the damage is

$$\text{damage} = \sum_{i=1}^{m} w_i \sum_{j} (R_{ij} - S_{ij})^2$$

**Write `repair_map(A, p, k, w)`.**

**Find the right part $S$, an `(m, n - p)` array,** such that the whole table (the fixed columns followed by $S$) is simple and the damage is smallest. **Return $S$ and the damage.**

If the fixed columns alone are not simple, no repair exists: **return `None`**.

Fixed columns may repeat or be mixes of each other.
