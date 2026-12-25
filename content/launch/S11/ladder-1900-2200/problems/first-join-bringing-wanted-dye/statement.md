A weaving village has `n` looms. Loom `i` has one pot of dye with colour `dye[i]`. At first every loom works alone.

Then `m` agreements are signed, one after another. Agreement number `t` names looms `a` and `b`: from then on, their two groups form one group and share all their pots. If they already share a group, nothing changes.

You are asked `q` questions `(u, c)`.

**For each question, find the number of the first agreement after which the group of loom `u` has a pot of colour `c`. Answer `0` if it has one before any agreement, and `-1` if it never gets one.**

Each question looks at the whole history from the start. Write the function `firstJoin(n, dye, joins, questions)` (in Python and C: `first_join`) that returns one number for each question.
