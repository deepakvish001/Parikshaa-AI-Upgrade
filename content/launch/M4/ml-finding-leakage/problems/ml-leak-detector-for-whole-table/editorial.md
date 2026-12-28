## Problem

**Give every column two strengths and one code, and count the test rows that also stand in train.**

```text
Input          Output
1              1
6 2 4 0.9      1.000000 0.500000 1
5 nan 12 2     0.500000 1.000000 2
1 7 15 2       0.666667 0.500000 3
4 nan 11 3     0.666667 0.666667 0
2 3 14 1
1 9 13 3
3 nan 16 nan
1 0 1 0 0 1
1 7 15 2
5 nan 12 3
```

Column 1 separates by its values, column 2 only by its empty cells, column 3 is an ID, and column 4 is ordinary. One test row is copied from train.

## Understand The Problem

- The strength depends only on the order of the numbers, so no scaling is needed.
- The gap check uses the same rule on a list of 0 and 1.
- A code stops at the first reason that fits.

> **Note:** A clean code is no proof. Two harmless columns may give the answer away together, and then only a question about how the table was made helps.

## Coming Up With The Solution

### Example 1: ties by hand

Values 4, 2, 2, 1 with y = 1, 1, 0, 0. The pairs are 4 against 2: won, 4 against 1: won, 2 against 2: half, 2 against 1: won. That is 3.5 of 4, so P = 0.875. By groups of equal values: at 2 there is one zero below and one equal, which gives 1 + 0.5; at 4 there are two zeros below.

**Why this example?** Both ways must agree when values repeat.

### Brute force

Compare all pairs. With 10,000 rows in each group that is 100 million pairs for a single column.

### Optimal

Find the different values of a column and count the ones and zeros at each. A running sum of the zeros tells how many lie below. Each one at a value wins those and half of the zeros beside it. Sorting is the only slow part. For the shared rows replace `nan` by a number that cannot occur, number the different rows of both tables together, and look up the test numbers among the train numbers.

## Writing The Solution

Read the input, call `leak_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d * (n + u) log(n + u)) and the extra space is O((n + u) * d).

Common mistake: Giving equal values different ranks. The gap column has only two values, so its strength then depends on the order of the rows.

**Check each column alone, its gaps too, before you trust what all of them say together.**
