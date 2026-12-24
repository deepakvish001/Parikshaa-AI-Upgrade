A friends' club has `n` members, numbered `1` to `n` in the order they joined. Member `1` started it. Member `k` invited members `2k` and `2k + 1`, when those numbers are at most `n`.

The **team** of a member is that member, the members they invited, the members those invited, and so on.

**For each of `q` questions, find the number of members in the team of member `k`.**

Write the function `teamSizes(n, asked)` (in Python and C: `team_sizes`) that returns one size for each question.
