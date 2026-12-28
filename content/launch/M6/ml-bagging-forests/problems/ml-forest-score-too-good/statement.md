A forest of `T` trees guesses the yield class of a farm: 0 for low, 1 for normal, and so on. Every tree learned from its own pile of rows, drawn from the same `n` farms with the number put back each time. The team has no spare farms for a test, so it wants to score the forest on these same `n` farms, in a way that is **fair for farms the forest has not met**:

- For one farm, only the trees that **did not learn from that farm** may vote. The class with the most votes is the answer; a tie goes to the smallest class.
- A farm for which no tree may vote is **skipped**. It counts neither as right nor as wrong.
- The score is the share of right answers among the farms that were not skipped.

The program in the starter was written for this. It runs without an error, but something is off: it says 0.98, and on farms from the next district the same forest gets only 0.70.

**Find the mistake in `honest_score(draws, votes, y, classes)` and repair it.** `draws` has shape `(T, m)`: the rows each tree learned from. `votes` has shape `(T, n)`: the class each tree gives to each farm. `y` holds the `n` true classes, and `classes` is how many classes there are. Return the score and the number of farms that were not skipped. If all farms are skipped, return `0.0` and `0`. Do not change the inputs.
