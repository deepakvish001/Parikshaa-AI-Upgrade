**Add up, over all `n!` orders of a queue, the number of children who can see, modulo `1000000007`.**

- Child `i` has height `h[i]`.
- A child **can see** if **fewer than `k`** of the children standing ahead are at least as tall as that child.
- Children are different people even when their heights are equal.

Write the function `totalViewers(h, k)` (in Python and C: `total_viewers`) that returns this sum.
