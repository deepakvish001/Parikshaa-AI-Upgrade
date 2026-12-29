**After every merge notice, print the number of buddy pairs in the whole college.**

- There are `n` students, each in a club of their own at the start.
- A notice `a b` merges the club of student `a` and the club of student `b`. If they are already in one club, it changes nothing.
- A **buddy pair** is two different students in the same club. The pair (1, 2) and the pair (2, 1) are the same pair.

Write `pairCounts(n, notices)` (in Python and C: `pair_counts`) that returns one number for each notice.
