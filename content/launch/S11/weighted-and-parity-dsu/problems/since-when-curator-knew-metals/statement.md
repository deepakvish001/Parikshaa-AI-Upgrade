A museum has `n` old coins. Each one is either **gold** or **silver**, but nobody knows which. A touchstone test can only compare two coins. The curator writes `q` lines in a diary:

- `1 a b t` is a test result: coins `a` and `b` are of the **same** metal (`t = 0`) or of **different** metals (`t = 1`).
- `2 a b` is a question about coins `a` and `b`.

Some results are wrong. A result is **ignored** if it cannot be true together with all the results accepted before it. Every other result is accepted.

The curator *knows* the relation of two coins when the accepted results allow only one answer to "same or different".

**For every question, print the number of the diary line after which the curator first knew the relation, and then `same` or `different`. Print `unknown` if she does not know it yet.** Lines are numbered from 1 to `q`, and questions count as lines too. A coin is always known to be the same as itself: for `a = b` print `0 same`.

Write the function `sinceWhen(n, diary)` (in Python and C: `since_when`) that returns, for each question, the line number and `0` for same or `1` for different, or `(-1, -1)` for unknown.
