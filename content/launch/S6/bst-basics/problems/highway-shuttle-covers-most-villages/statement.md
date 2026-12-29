**Find the largest number of villages one stretch can serve, and the milestone of the first village on that stretch.**

- Each village on a highway is known by its milestone, its distance in kilometres from the city.
- The milestones are in a search tree: smaller ones on the **left** and larger ones on the **right**, all different.
- A stretch runs from kilometre `s` to kilometre `s + d`, both ends included.
- If several stretches serve the most villages, choose the one whose first village is nearest to the city.

Write `bestRun(n, val, left, right, d)` (in Python and C: `best_run`) that returns these two numbers.
