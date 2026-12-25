A cricket coach numbers her players `1` to `n`. She builds a batting chain that **starts with player `1` and ends with player `n`**. There are `m` allowed pairs: pair `j` says that player `b[j]` may bat right after player `a[j]`, and always `a[j] < b[j]`. No pair is listed twice.

The coach writes all possible chains in dictionary order: compare two chains at the first place where they differ, and the smaller player number comes first.

**Return the `k`-th chain in this order.** If there are fewer than `k` chains, return an empty list.

Write the function `kthChain(n, k, a, b)` (in Python and C: `kth_chain`).
