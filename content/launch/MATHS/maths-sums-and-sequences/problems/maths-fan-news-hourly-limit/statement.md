Your cricket team has won. At hour `0`, `s` fans know the result. In every hour, each fan who knows it at the start of the hour can tell one new person. The town network lets at most `k` new people be told in one hour. So in one hour, the number of new people is the smaller of "people who know" and `k`.

**Find the smallest number of hours after which at least `n` people know the result.**

Write the function `hoursToTell(n, s, k)` (in Python and C: `hours_to_tell`). There are `t` independent questions.
