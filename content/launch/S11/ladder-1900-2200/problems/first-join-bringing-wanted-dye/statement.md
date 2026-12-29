There are `n` looms; loom `i` has one pot of dye with colour `dye[i]`, and at first every loom is its own group. Then `m` agreements merge groups, one after another. You get `q` questions `(u, c)`.

**For each question, find the number of the first agreement after which the group of loom `u` has a pot of colour `c`. Answer `0` if it has one before any agreement, and `-1` if it never gets one.**

- Agreement number `t` names looms `a` and `b`: from then on, their two groups form one group and share all their pots.
- If they already share a group, nothing changes.
- Each question looks at the whole history from the start.

Write the function `firstJoin(n, dye, joins, questions)` (in Python and C: `first_join`) that returns one number for each question.
