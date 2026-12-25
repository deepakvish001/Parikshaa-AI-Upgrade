A fair ground has `n` signboards. On them are `m` painted arrows, and each arrow leads from one signboard `u` to a signboard `v`. A visitor who stands at a signboard chooses any one of its arrows and walks along it. A visitor at a signboard with no arrow cannot make another walk. An arrow may lead back to the same signboard.

You get `q` questions. Question `i` says: a visitor starts at signboard `s` and follows **exactly** `k` arrows.

**For each question, find at how many different signboards the visitor can be at the end.** If no walk of exactly `k` arrows exists, the answer is `0`.

Write the function `afterArrows(n, arrows, questions)` (in Python and C: `after_arrows`) that returns the answers in order.
