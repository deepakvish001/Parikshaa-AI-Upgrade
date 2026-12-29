For each question, count the signboards where a visitor can be after exactly `k` arrows.

- There are `n` signboards and `m` arrows. Each arrow leads from signboard `u` to signboard `v`. An arrow may lead back to the same board.
- A visitor chooses any one arrow of their board and walks it. With no arrow, they cannot walk.
- There are `q` questions, each: start at `s` and follow **exactly** `k` arrows.

**For each question, find at how many different signboards the visitor can end.** If no walk of exactly `k` arrows exists, the answer is `0`.

Write the function `afterArrows(n, arrows, questions)` (in Python and C: `after_arrows`) that returns the answers in order.
