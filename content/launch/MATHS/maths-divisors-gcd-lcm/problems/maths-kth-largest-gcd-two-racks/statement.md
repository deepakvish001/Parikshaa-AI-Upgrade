A railway yard has two racks. Rack A holds `n` rails of lengths `a[i]`, rack B holds `m` rails of lengths `b[j]`. A **pair** is one rail of rack A with one rail of rack B, so there are `n · m` pairs. The **cut** of a pair is `gcd(a[i], b[j])`: the longest piece length that cuts both rails with nothing left over.

Write all `n · m` cuts in order from largest to smallest, keeping repeats. **For each query `k`, find the k-th cut in this order** (`k = 1` is the largest).

Write the function `kthLargest(a, b, ks)` (in Python and C: `kth_largest`) that returns the answers in the order of the queries.
