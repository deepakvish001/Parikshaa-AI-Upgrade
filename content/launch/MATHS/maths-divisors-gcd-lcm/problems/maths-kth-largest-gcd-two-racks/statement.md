There are `n` rails of lengths `a[i]` in rack A and `m` rails of lengths `b[j]` in rack B. A **pair** is one rail of each, so there are `n · m` pairs. The **cut** of a pair is `gcd(a[i], b[j])`: the longest piece length that cuts both rails with nothing left over.

Write all the cuts from largest to smallest, keeping repeats. **For each query `k`, find the k-th cut in this order** (`k = 1` is the largest).

Write the function `kthLargest(a, b, ks)` (in Python and C: `kth_largest`) that returns the answers in the order of the queries.
