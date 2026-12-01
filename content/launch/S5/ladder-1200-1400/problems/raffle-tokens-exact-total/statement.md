At the school fest in Nashik, the lucky draw has `n` tokens numbered `1, 2, ..., n`. For the last round, the head girl Gauri must hand the principal exactly `k` **different** tokens whose numbers add up to exactly `S`. Before she chooses, she wants to see her options in a fixed order.

Write each way as its `k` token numbers in **increasing** order. Ways are compared like words in a dictionary: the way with the smaller first number comes first; if the first numbers are equal, the smaller second number decides; and so on. For example, with `n = 6`, `k = 3` and `S = 10`, all the ways are, in order:

1. `1 3 6`
2. `1 4 5`
3. `2 3 5`

There can be very many ways, so Gauri only wants the first few.

**For each question, print how many ways you print, `c`, which is `m` or the number of all ways if that is smaller. Then print the first `c` ways in dictionary order, one per line.** If there is no way at all, print just `0`.

You get `t` questions. Write the function `firstWays(n, k, S, m)`, which returns the first ways (in Python and C the name is `first_ways`). With `n = 60` and `k = 30` there are more than `10^17` groups of tokens, so a search must stop every branch that cannot reach `S`, not only the branches that pass it.
