A power company in Bhopal has several monthly meter rows for each house. A model learns from the train rows and is judged on the test rows. In the test it misses by only 4 units. But in a colony whose houses it has never met, it misses by 19 units. The program that makes the two piles runs without any error, and it is already in the editor. **Find the bug and repair it.**

This is what the program should do. `house[i]` is the house number of row `i`, and `order` holds every house number once.

1. Go through the houses in `order`. Put **all rows** of the house into the test pile.
2. Stop as soon as the test pile holds **at least** `percent` percent of all `n` rows.
3. The last house of `order` is never taken, even if the share is not reached. So the train pile is never empty.
4. All rows that are not in the test pile are the train pile.

The first house is always taken. The test pile may be larger than the share asked for, because the last house taken comes whole.

**Repair `split_houses(house, order, percent)`.** `house` and `order` are 1-D integer arrays. Return the row numbers of the train pile and of the test pile, each in rising order. Rows are numbered from 0. Do not change the inputs.

The program around your function reads the cases and prints both piles.
