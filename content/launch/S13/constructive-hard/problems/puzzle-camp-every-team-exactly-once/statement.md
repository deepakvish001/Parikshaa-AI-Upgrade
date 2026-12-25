A puzzle camp in Mysuru has `n` children, with numbers `1` to `n`. Every day all children split into teams of exactly `k`, and each team solves one big puzzle. `n` is a multiple of `k`, so nobody is left out.

The camp leader wants a perfect plan: **every possible team of `k` children works together on exactly one day of the camp.** So two different days never share a team, and at the end no team is missing.

The first day is already over. Its teams are given.

**Plan all the other days.** This is possible for every allowed input. If there are several plans, print any one of them.

Write the function `campPlan(n, k, firstDay)` (in Python and C: `camp_plan`) that returns the teams of the other days.
