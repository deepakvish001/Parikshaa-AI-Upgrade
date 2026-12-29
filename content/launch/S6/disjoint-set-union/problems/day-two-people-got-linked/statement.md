**For each question `a b`, print the number of the friendship after which `a` and `b` were linked for the first time, and how many members their group had right after it.**

- There are `n` members and `m` friendships, numbered `1` to `m` in the order they happened.
- Two members are **linked** if a chain of friendships leads from one to the other. A member's group is that member with everyone linked to them.
- There are `p` questions.
- If `a = b`, print `0 1`. If they are never linked, print `-1 0`.

Write `firstLinked(n, friendships, questions)` (in Python and C: `first_linked`).
