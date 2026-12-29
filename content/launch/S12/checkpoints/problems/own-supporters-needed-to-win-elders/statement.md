**For each of `q` questions, find the smallest number `x` of starting supporters that makes the target reachable.**

- `n` elders live along one street. Elder `i` has `v[i]` followers.
- A candidate starts with `x` supporters and visits elders in any order.
- An elder joins only if the candidate has **at least as many supporters as the elder has followers** at that moment.
- When elder `i` joins, the candidate gains `v[i]` supporters. Each elder can join only once.
- A question `l r t` means: only elders `l` to `r` may be visited, and the candidate wants at least `t` supporters in the end.
- The questions do not affect each other.

Write the function `fewestOwn(v, queries)` (in Python and C: `fewest_own`) that returns one number for every question.
