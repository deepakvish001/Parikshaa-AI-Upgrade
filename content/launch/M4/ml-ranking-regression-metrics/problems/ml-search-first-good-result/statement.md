A shop app in Surat shows a list of sarees for every search. For old searches the team knows which shown results were good. Row $i$ of the matrix `rel` is one search, in the order shown on the screen: `1` for a good result, `0` for a bad one.

A shopper looks only at the first $k$ results. Let $r_i$ be the place (counted from **1**) of the first good result of search $i$. A search counts at $k$ only when it has a good result and $r_i \le k$. With $q$ searches:

$$\text{hit}(k) = \frac{1}{q} \cdot \#\{i : r_i \le k\}$$

$$\text{MRR}(k) = \frac{1}{q} \sum_{i:\ r_i \le k} \frac{1}{r_i}$$

A search with no good result among its first $k$ gives 0 to both, but it is **still counted** in $q$. Good results after the first one change nothing. If $k$ is larger than the row, the shopper sees the whole row.

**Write `first_good(rel, ks)`.** `rel` is a matrix of 0 and 1 with one row a search, `ks` a 1-D integer array. Its values can come in any order and can repeat. Return two 1-D arrays as long as `ks`: the hit rate and the MRR for each `k`, in the order of `ks`. Do not change the inputs.

The program around your function reads the cases and prints the results.
