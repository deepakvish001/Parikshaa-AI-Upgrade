A delta canal network has `n` sluice gates joined as a tree. Gate `1` is at the headworks, and every other gate `i` is joined by a canal to gate `parent[i]`. Gate `i` waters fields of crop `crop[i]`.

An inspector travels from gate `a` to gate `b` along the only route, and passes every gate on it, including `a` and `b`. For each query `(a, b, c, k)`, **print the `k`-th gate of crop `c` that he meets**, counting in the order of travel from `a`. Print `-1` if the route has fewer than `k` gates of crop `c`.

Write the function `kthGates(n, parent, crop, queries)` (in Python and C: `kth_gates`) that returns the answers in order.
