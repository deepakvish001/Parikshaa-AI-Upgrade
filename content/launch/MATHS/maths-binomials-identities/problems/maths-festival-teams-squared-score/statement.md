At a village festival, `n` children are to play. They are split into **teams**: every child is in exactly one team, and no team is empty. Teams have no names, so two splits differ only if some pair of children is together in one and apart in the other.

A split with `t` teams earns a **score of `t × t`**, because the organiser must buy one prize for every pair of team flags.

**For each asked `n`, add up the scores of all possible splits of `n` children.** Print each total modulo `1000000007`.

Write the function `totalScores(queries)` (in Python and C: `total_scores`) that returns the answers in order.
