**For each of `q` questions, find the number of members in the team of member `k`.**

- There are `n` members, numbered `1` to `n`. Member `1` started the club.
- Member `k` invited members `2k` and `2k + 1`, when those numbers are at most `n`.
- The **team** of a member is that member, the members they invited, the members those invited, and so on.

Write `teamSizes(n, asked)` (in Python and C: `team_sizes`) that returns one size for each question.
