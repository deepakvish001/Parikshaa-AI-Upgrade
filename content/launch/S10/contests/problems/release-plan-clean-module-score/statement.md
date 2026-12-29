Cut a queue of commits into releases so that the score is as large as possible.

- `n` commits wait in a fixed order. Commit `i` touches module `a_i`.
- Each **release** takes the next few commits in order, at least 1 and at most `k`. All commits must be shipped.
- A module is **clean** in a release if **exactly one** commit of that release touches it. The same module can be clean again in another release.
- Each clean module of each release earns 1 point. Each release costs `p` points.
- The score is total points earned minus total cost.

**Return the largest possible score.** It can be negative.

Write the function `bestScore(n, k, p, a)` (in Python and C: `best_score`).
