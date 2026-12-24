A library has `n` jobs to finish, and job `i` takes `hours[i]` hours. A volunteer shift can hold any set of jobs whose hours add up to at most `H`. Some pairs of jobs **clash**, like drilling a shelf and running story hour, so two clashing jobs can never be in the same shift.

**Find the fewest shifts that finish all the jobs.** A job cannot be split.

Write the function `fewestShifts(hours, H, clashes)` (in Python and C: `fewest_shifts`).
