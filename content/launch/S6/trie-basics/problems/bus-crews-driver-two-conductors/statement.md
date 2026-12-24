A bus depot has `n` drivers and `m` conductors. Each person has a home route code, a word of lowercase letters. Codes with the same beginning mean homes close together.

A **crew** is one driver and **two** conductors. Its score is the number of letters that **all three** codes share at the start. A person can be in at most one crew, and nobody has to be in one.

**Find the largest total score over all crews the depot can form.**

Write the function `bestCrewScore(drivers, conductors)` (in Python and C: `best_crew_score`).
