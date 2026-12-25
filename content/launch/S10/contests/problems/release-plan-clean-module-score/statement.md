An office has `n` commits waiting, in a fixed order. Commit `i` touches the module `a_i`. The team must ship all of them in **releases**: each release takes the next few commits in order, at least 1 and at most `k` of them.

A module is **clean** in a release if **exactly one** commit of that release touches it. A module touched two or more times in the same release gives a merge conflict and earns nothing. The same module can be clean again in another release.

Each clean module of each release earns 1 point. Each release also costs `p` points for testing. The score is the total of points earned minus the total cost.

**Find the largest possible score.** It can be negative.

Write the function `bestScore(n, k, p, a)` (in Python and C: `best_score`).
