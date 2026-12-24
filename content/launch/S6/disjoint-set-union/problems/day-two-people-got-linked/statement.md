A town club noted `m` friendships among its `n` members, in the order they happened, and numbered them `1` to `m`. A year later, the newsletter editor asks `p` questions.

Two members are **linked** if a chain of friendships leads from one to the other. The group of a member is that member together with everyone linked to them.

**For each question `a b`, print the number of the friendship after which `a` and `b` were linked for the first time, and how many members their group had right after that friendship.** If `a = b`, print `0 1`. If they are never linked, print `-1 0`.

Write the function `firstLinked(n, friendships, questions)` (in Python and C: `first_linked`).
