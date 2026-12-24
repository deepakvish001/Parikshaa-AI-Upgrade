A college club has `n` jobs to finish before its fest, and one team that does them **one at a time**. Job `i` must be done in hall `h_i`, which is `1` or `2`. There are `m` rules `a b`: job `a` must be finished before job `b` starts.

The team may begin in either hall. Each time its next job is in the other hall, it has to **walk** across the campus.

**Find the fewest walks needed to finish all jobs.** If the rules go round in a circle, the answer is `-1`.

Write the function `fewestWalks(n, hall, rules)` (in Python and C: `fewest_walks`) that returns the number of walks.
