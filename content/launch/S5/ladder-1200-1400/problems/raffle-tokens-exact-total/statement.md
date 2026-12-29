There are tokens numbered `1, 2, ..., n`. A **way** is a choice of exactly `k` **different** tokens whose numbers add up to exactly `S`, written in **increasing** order.

Ways are ordered like words in a dictionary: the smaller first number comes first; if those are equal, the smaller second number decides, and so on. For `n = 6`, `k = 3`, `S = 10` all the ways are `1 3 6`, `1 4 5`, `2 3 5`.

You get `t` questions. **For each, print `c`, which is `m` or the number of all ways if that is smaller. Then print the first `c` ways in dictionary order, one per line.** If there is no way, print just `0`.

Write the function `firstWays(n, k, S, m)` (in Python and C: `first_ways`), which returns the first ways. With `n = 60` and `k = 30` there are more than `10^17` groups of tokens, so a search must stop every branch that cannot reach `S`, not only the branches that pass it.
