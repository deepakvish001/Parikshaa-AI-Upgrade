A courier company parks `n` bicycles in one long rack, in positions `1` to `n`. The bicycle in position `i` has the tag number `a_i`. The tags are old and hard to read: two tags are **confusable** if their numbers differ by at most `d`.

A supervisor gives `q` orders. Order `k` names a part of the rack, the positions `l_k` to `r_k`. A bicycle in that part is **clear** if **no other** bicycle in the same part has a tag confusable with its own. Bicycles outside the part do not matter.

**For every order, count the clear bicycles in its part.**

Write the function `clearTags(n, q, d, a, l, r)` (in Python and C: `clear_tags`) that returns the `q` counts.
