Repair a train-test split that must keep all rows of a house on one side. The current program runs without any error, but the model misses by only 4 units in the test and by 19 units in a colony whose houses it has never met. **Find the bug and repair it.**

`house[i]` is the house number of row `i`, and `order` holds every house number once. The program should:

1. Go through the houses in `order`. Put **all rows** of the house into the test pile.
2. Stop as soon as the test pile holds **at least** `percent` percent of all `n` rows.
3. The last house of `order` is never taken, even if the share is not reached. So the train pile is never empty.
4. All rows not in the test pile are the train pile.

The first house is always taken. The test pile may be larger than the share asked for, because the last house taken comes whole.

**Repair `split_houses(house, order, percent)`.** `house` and `order` are 1-D integer arrays. **Return the row numbers of the train pile and of the test pile**, each in rising order. Rows are numbered from 0. Do not change the inputs.
