## Problem

**Guess the class of each new row by a weighted vote of the old rows, with a temperature chosen from the old rows, and be right at least 85 times in 100.**

```text
Input                Output
8 2 4 4              0 3 1 2
3.0000 3000.0000 0
3.2000 3500.0000 0
3.1000 7000.0000 1
2.9000 6500.0000 1
5.0000 3200.0000 2
4.9000 2900.0000 2
5.2000 7100.0000 3
5.0000 6400.0000 3
3.1000 3100.0000
5.1000 6900.0000
3.0000 6800.0000
4.8000 3300.0000
```

Each new row has two old neighbours of one class once both columns are on the same scale, so their votes give 0, 3, 1 and 2.

## Understand The Problem

- The old rows are the keys, the labels as one-hot rows are the values.
- Some old labels are wrong, so the nearest row alone is not to be trusted.
- The new rows need the same mean and spread as the old ones.

> **Note:** Real attention learns matrices that decide which numbers matter in a distance; here you set the scale by hand.

## Coming Up With The Solution

### Example 1: three old rows on a line

Old rows 0 (class A), 1 (class B), 3 (class B), new row 0.4, T = 1. Squared distances 0.16, 0.36, 6.76. The exponentials are 0.8521, 0.6977 and 0.0012. Class A gets 0.8521, class B 0.6989: the guess is A. With T = 100 all three speak almost alike and B wins two to one.

**Why this example?** It shows that the temperature alone can change the answer.

### Brute force

Vote for one row at a time in plain Python, for every old row, every other row and every temperature. For 1500 rows and six temperatures that is 13 million exponentials.

### Optimal

Subtract the mean and divide by the spread of the old rows, with 1 in place of a spread of 0. Make the table of squared distances among the old rows and hide its diagonal with infinity. For each temperature turn the table into weights, multiply by the one-hot labels and count the right guesses. Use the winner on the table from new rows to old rows.

## Writing The Solution

Read the input, call `guess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c n^2 + n m) for c temperatures and the extra space is O(n^2 + n m).

Common mistake: Testing the temperature with the row's own label in the vote. The smallest temperature then scores 100 percent and copies every wrong label.

**A memory may judge its temperature only on rows that are not allowed to hear themselves.**
