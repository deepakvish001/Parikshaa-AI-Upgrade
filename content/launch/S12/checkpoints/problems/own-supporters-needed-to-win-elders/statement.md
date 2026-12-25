`n` village elders live along one street. Elder `i` has `v[i]` followers. A new candidate for sarpanch starts with `x` supporters of their own and then visits elders, in any order.

An elder agrees to join only if the candidate has **at least as many supporters as the elder has followers** at that moment. When elder `i` joins, the candidate gains `v[i]` supporters. Each elder can join only once.

You get `q` questions. A question `l r t` means: only the elders `l` to `r` may be visited, and the candidate wants at least `t` supporters in the end. The questions do not affect each other.

**For each question, find the smallest `x` that makes the target reachable.**

Write the function `fewestOwn(v, queries)` (in Python and C: `fewest_own`) that returns one number for every question.
