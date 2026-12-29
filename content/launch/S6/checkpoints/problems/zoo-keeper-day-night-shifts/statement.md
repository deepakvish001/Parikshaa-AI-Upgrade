**Find the smallest number of shifts needed to finish all jobs.** If some jobs can never be done because the rules go in a circle, the answer is `-1`.

- There are `n` jobs. Job `i` is a **day** job (`D`) or a **night** job (`N`).
- There are `m` rules. A rule `a b` says job `a` must be finished before job `b` is started.
- Shifts alternate: **day, night, day, night**, and so on. The first is a day shift.
- A day shift does only `D` jobs and a night shift only `N` jobs.
- A shift can do **any number** of jobs, one after another, as long as each job's earlier jobs are finished, even earlier in the same shift.
- A shift may do no job, and it still counts.

Write `fewestShifts(n, kinds, rules)` (in Python and C: `fewest_shifts`).
