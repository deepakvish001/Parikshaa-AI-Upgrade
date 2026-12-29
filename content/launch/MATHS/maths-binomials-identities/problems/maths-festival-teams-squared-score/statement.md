**For each asked `n`, add up the scores of all possible splits of `n` children into teams.** Print each total modulo `1000000007`.

- Every child is in exactly one team, and no team is empty.
- Teams have no names, so two splits differ only if some pair of children is together in one and apart in the other.
- A split with `t` teams has a **score of `t × t`**.

Write the function `totalScores(queries)` (in Python and C: `total_scores`) that returns the answers in order.
