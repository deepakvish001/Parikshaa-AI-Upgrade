A school treasure hunt has `n` clues. Some clues can be solved only after other clues. A rule `u v` means: clue `v` needs the answer of clue `u`.

On each day, the team solves **all** the clues whose needed clues were solved on **earlier** days. A clue solved today does not help with another clue on the same day. The rules have no circle.

**Find how many days the hunt takes, and how many clues are solved on each day.**

Write the function `cluesPerDay(n, rules)` (in Python and C: `clues_per_day`) that returns the number of clues for day 1, day 2, and so on.
