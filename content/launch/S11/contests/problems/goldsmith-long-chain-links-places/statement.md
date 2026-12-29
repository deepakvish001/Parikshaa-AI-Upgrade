A chain has `n` links. At the start the link at place `p` carries the number `p`, for every `p` from `1` to `n`; numbers stay on their links. `q` orders follow:

- `1 l r`: turn the stretch at places `l..r` around, so its last link comes first.
- `2 l r k`: take out the stretch at places `l..r`, close the gap, and put it back (not turned) so that its first link is now at place `k`.
- `3 p`: tell the number of the link at place `p`.
- `4 x`: tell the place of the link with number `x`.

**Answer every order of type `3` and `4`.**

Write the function `chainAnswers(n, orders)` (in Python and C: `chain_answers`) that returns the answers in order.
