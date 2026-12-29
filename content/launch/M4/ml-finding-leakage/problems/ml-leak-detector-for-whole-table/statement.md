Check every column of a customer table for leakage before training a model that says who will stop coming ($y = 1$) and who will stay ($y = 0$). An empty cell is `nan`.

**Strength** of a list of numbers, one for each of some rows: pick a random row with $y = 1$ and a random row with $y = 0$ from them. Let $P$ be the chance that the first has the larger number, where equal numbers count as one half. The strength is

$$\max(P,\ 1 - P)$$

and it is `0.5` if one of the two groups is empty.

For every column of `train` find:

- the **value strength**: from the rows where the column is not empty;
- the **gap strength**: from all rows, with the number 1 where the cell is empty and 0 where it is not;
- the **code**, the first that fits: `1` if the value strength is at least `bar`; `2` if the gap strength is at least `bar`; `3` if the column looks like an ID: no empty cell, only whole numbers, all different; `0` otherwise.

A strength that is less than `bar` by no more than $10^{-9}$ counts as reaching it.

Last, count the **shared rows**: the test rows that are equal to some train row in every column, where an empty cell equals an empty cell. Two equal test rows count as two.

**Write `leak_report(train, y, test, bar)`.** `train` has shape `(n, d)`, `y` has length `n`, `test` has shape `(u, d)`. **Return four things:** the `d` value strengths, the `d` gap strengths, the `d` codes and the number of shared rows. There may be 20000 train rows, so comparing every pair of rows takes too long. Do not change the inputs.
