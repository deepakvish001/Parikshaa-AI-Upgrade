Repair the **out-of-bag** score of a forest, which should be fair for farms the forest has not met. The forest guesses a yield class: 0 for low, 1 for normal, and so on.

Each of the `T` trees learned from its own pile, drawn from the same `n` rows with replacement.

- For one row, only the trees that **did not learn from that row** may vote. The class with most votes wins; a tie goes to the smallest class.
- A row for which no tree may vote is **skipped**: neither right nor wrong.
- The score is the share of right answers among rows not skipped.

The program runs without an error, but it says 0.98, while on farms from the next district the same forest gets only 0.70.

**Find the mistake in `honest_score(draws, votes, y, classes)` and repair it.** `draws` has shape `(T, m)`: the rows each tree learned from. `votes` has shape `(T, n)`: the class each tree gives each row. `y` holds the `n` true classes, `classes` their number. **Return the score and the number of rows not skipped.** If all are skipped, return `0.0` and `0`. Do not change the inputs.
