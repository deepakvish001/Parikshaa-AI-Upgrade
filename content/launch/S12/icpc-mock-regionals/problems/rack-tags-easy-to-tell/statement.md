**For every order, count the clear bicycles in its part of the rack.**

- `n` bicycles stand in positions `1` to `n`. The bicycle in position `i` has tag number `a_i`.
- Two tags are **confusable** if their numbers differ by at most `d`.
- There are `q` orders. Order `k` names the positions `l_k` to `r_k`.
- A bicycle in that part is **clear** if **no other** bicycle in the same part has a tag confusable with its own. Bicycles outside the part do not matter.

Write the function `clearTags(n, q, d, a, l, r)` (in Python and C: `clear_tags`) that returns the `q` counts.
