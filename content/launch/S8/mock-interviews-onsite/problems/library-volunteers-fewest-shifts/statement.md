**Find the fewest shifts that finish all `n` jobs.** A job cannot be split.

- Job `i` takes `hours[i]` hours.
- One shift can hold any set of jobs whose hours add up to at most `H`.
- Some pairs of jobs **clash**. Two clashing jobs can never be in the same shift.

Write the function `fewestShifts(hours, H, clashes)` (in Python and C: `fewest_shifts`).
