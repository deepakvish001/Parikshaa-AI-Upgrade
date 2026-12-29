**Find the fewest walks between two halls needed to finish all jobs.** If the rules go round in a circle, the answer is `-1`.

- There are `n` jobs, done **one at a time** by one team. Job `i` must be done in hall `h_i`, which is `1` or `2`.
- There are `m` rules `a b`: job `a` must be finished before job `b` starts.
- The team may begin in either hall. Each time its next job is in the other hall, it has to **walk** there.

Write `fewestWalks(n, hall, rules)` (in Python and C: `fewest_walks`) that returns the number of walks.
