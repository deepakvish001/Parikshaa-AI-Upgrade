Along one highway, each village is known by its milestone, the distance in kilometres from the city. The transport office keeps the milestones in a search tree: below every entry, smaller ones are on the **left** and larger ones on the **right**, all different.

A new shuttle bus will run on one stretch of the highway, from kilometre `s` to kilometre `s + d`, both ends included.

**Find the largest number of villages one stretch can serve, and the milestone of the first village on that stretch.** If several stretches serve that many, choose the one whose first village is nearest to the city.

Write the function `bestRun(n, val, left, right, d)` (in Python and C: `best_run`) that returns these two numbers.
