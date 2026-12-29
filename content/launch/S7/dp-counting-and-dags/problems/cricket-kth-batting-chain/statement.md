Find the `k`-th batting chain from player `1` to player `n` in dictionary order.

- Players are numbered `1` to `n`. There are `m` allowed pairs: player `b[j]` may bat right after `a[j]`, always `a[j] < b[j]`. No pair is listed twice.
- A chain **starts with player `1` and ends with player `n`**.
- Compare two chains at the first place where they differ: the smaller number comes first.

**Return the `k`-th chain. If there are fewer than `k` chains, return an empty list.**

Write the function `kthChain(n, k, a, b)` (in Python and C: `kth_chain`).
