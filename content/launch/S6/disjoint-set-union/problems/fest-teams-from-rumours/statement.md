For the college fest, each of `n` students was secretly put in the **Red** team or the **Blue** team. You hear rumours one by one:

- `1 a b`: `a` and `b` are in the **same** team.
- `2 a b`: `a` and `b` are in **different** teams.
- `3 a b`: your friend asks what you know about `a` and `b`.

A rumour of type `1` or `2` is **false** if it cannot be true together with all the rumours you accepted before it. Ignore false rumours. Accept every other one.

**For every question, print `same`, `different` or `unknown`, using the accepted rumours only.** At the end print two numbers: how many rumours were false, and in how many ways the `n` students can be given teams so that every accepted rumour is true. Print the number of ways **modulo** `1000000007`. A team may be empty.

Write the function `teamRumours(n, rumours)` (in Python and C: `team_rumours`).
