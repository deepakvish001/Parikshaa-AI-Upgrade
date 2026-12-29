List every way for friends to give gifts so that no one gives to themselves or their roommate.

`n` friends are numbered `1` to `n`. Every friend gives **exactly one** gift and gets **exactly one**. Some share a room with one other friend (rooms are for two at most).

A **way** is `p_1 p_2 … p_n`, where `p_i` gets the gift of friend `i`; every friend appears once.

**Print the number of ways, then every way on its own line in dictionary order** (compare `p_1`, then `p_2`, and so on). If there is none, print just `0`.

For example, with 4 friends, where friends 1 and 2, are roommates, friends 1 and 2 must give to 3 or 4, so the ways are `3 4 1 2`, `3 4 2 1`, `4 3 1 2`, `4 3 2 1`.

Write recursive `giveFrom(i)` (in Python and C: `give_from`) that chooses who gets friend `i`'s gift, in increasing order, skipping invalid or taken friends, then calls for `i + 1`. When all `n` have chosen, record the way.
