There are `n` coins, each **gold** or **silver**, and a diary of `q` lines:

- `1 a b t` is a test result: coins `a` and `b` are of the **same** metal (`t = 0`) or **different** metals (`t = 1`).
- `2 a b` is a question about coins `a` and `b`.

A result is **ignored** if it cannot be true together with all results accepted before it. The relation of two coins is *known* when the accepted results allow only one answer to "same or different".

**For every question, print the number of the diary line after which the relation was first known, and then `same` or `different`. Print `unknown` if it is not known yet.** Lines are numbered from 1 to `q`, questions included. For `a = b` print `0 same`.

Write the function `sinceWhen(n, diary)` (in Python and C: `since_when`) that returns, for each question, the line number and `0` for same or `1` for different, or `(-1, -1)` for unknown.
