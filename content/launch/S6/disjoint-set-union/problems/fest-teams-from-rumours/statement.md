Each of `n` students is in the **Red** or the **Blue** team. **For every question, print `same`, `different` or `unknown`, using the accepted rumours only.**

Lines arrive one by one:

- `1 a b`: `a` and `b` are in the **same** team.
- `2 a b`: `a` and `b` are in **different** teams.
- `3 a b`: a question about `a` and `b`.

A rumour of type `1` or `2` is **false** if it cannot be true together with all the rumours accepted before it. Ignore false rumours and accept every other one.

At the end print two numbers: how many rumours were false, and in how many ways the `n` students can be given teams so that every accepted rumour is true, **modulo** `1000000007`. A team may be empty.

Write `teamRumours(n, rumours)` (in Python and C: `team_rumours`).
