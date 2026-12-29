There are `m` saris; sari `i` has two **different** border colours, `u[i]` at one end and `v[i]` at the other, and a fabric `f[i]`. **Find an order of all the saris that makes one closed ring, or say that there is none.** Any valid order is accepted.

- Each sari may be turned round.
- Where two neighbouring saris touch, the two touching ends must have **the same colour**.
- Two neighbouring saris must have **different fabrics**.
- The last and first saris are neighbours too.

Write the function `borderRing(n, u, v, f)` (in Python and C: `border_ring`), where colours are `1..n`, that returns the sari numbers (from `1`) in ring order, or an empty list. In C it writes them into `order` and returns `1`, or returns `0`.
