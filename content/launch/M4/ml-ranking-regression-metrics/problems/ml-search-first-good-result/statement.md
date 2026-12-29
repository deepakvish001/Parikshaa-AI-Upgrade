For several values of `k`, compute how early the first good result of each search appears. Row $i$ of the matrix `rel` is one search in screen order: `1` for a good result, `0` for a bad one.

A shopper looks only at the first $k$ results. Let $r_i$ be the place (counted from **1**) of the first good result of search $i$. A search counts at $k$ only when it has a good result and $r_i \le k$. With $q$ searches:

$$\text{hit}(k) = \frac{1}{q} \cdot \#\{i : r_i \le k\}$$

$$\text{MRR}(k) = \frac{1}{q} \sum_{i:\ r_i \le k} \frac{1}{r_i}$$

A search with no good result among its first $k$ gives 0 to both, but is **still counted** in $q$. Good results after the first change nothing. If $k$ is larger than the row, the shopper sees the whole row.

**Write `first_good(rel, ks)`.** `rel` is a matrix of 0 and 1 with one row a search, `ks` a 1-D integer array whose values can come in any order and repeat. **Return two 1-D arrays** as long as `ks`: the hit rate and the MRR for each `k`, in the order of `ks`. Do not change the inputs.
