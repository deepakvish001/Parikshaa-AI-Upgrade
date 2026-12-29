**Plan all the days after the first so that every possible team of `k` children works together on exactly one day.** This is possible for every allowed input. If there are several plans, print any one of them.

- There are `n` children, numbered `1` to `n`, and `n` is a multiple of `k`.
- Every day all children split into teams of exactly `k`.
- Two different days never share a team, and at the end no team is missing.
- The first day is already over. Its teams are given.

Write the function `campPlan(n, k, firstDay)` (in Python and C: `camp_plan`) that returns the teams of the other days.
