Find how many days it takes to solve `n` clues, and how many are solved each day.

- A rule `u v` means: clue `v` needs the answer of clue `u`.
- On each day, the team solves **all** clues whose needed clues were solved on **earlier** days.
- A clue solved today does not help with another clue on the same day.
- The rules have no circle.

**Return the number of days, and the number of clues solved on each day.**

Write the function `cluesPerDay(n, rules)` (in Python and C: `clues_per_day`) that returns the number of clues for day 1, day 2, and so on.
