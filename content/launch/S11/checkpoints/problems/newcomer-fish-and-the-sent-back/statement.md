An aquarium has `k` tanks, numbered `0` to `k - 1`. Tank `j` has room for `c[j]` fish.

The fish arrive in `g` groups. A group is given as `mask amount`: it has `amount` fish, and each of them can live in tank `j` only if bit `j` of `mask` is `1`. Fish of one group may go to different tanks.

Then come `q` questions. A question `m t` asks: **if, besides the `g` groups, `t` more fish with mask `m` arrive, what is the smallest number of fish that must be sent back** so that all the others can be given a place? The fish may be placed in any way, and any fish, old or new, may be the one sent back.

The questions are independent: the newcomers of one question are not there in the next.

Write the function `sentBack(c, groups, questions)` (in Python and C: `sent_back`) that returns the `q` answers.
