For each question, find the smallest number of fish that must be sent back.

- There are `k` tanks, numbered `0` to `k - 1`. Tank `j` has room for `c[j]` fish.
- There are `g` groups of fish, each given as `mask amount`: `amount` fish, each able to live in tank `j` only if bit `j` of `mask` is `1`. Fish of one group may go to different tanks.
- A question `m t` asks: if `t` more fish with mask `m` arrive besides the `g` groups, what is the smallest number that must be sent back so that all others get a place?

Fish may be placed in any way, and any fish, old or new, may be the one sent back. The `q` questions are independent.

Write the function `sentBack(c, groups, questions)` (in Python and C: `sent_back`). **Return the `q` answers.**
