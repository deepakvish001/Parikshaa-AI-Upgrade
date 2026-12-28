## Problem

**Charge every row for what it lacks to the margin, and find the mean loss, how many rows pay and the slope for every score.**

```text
Input             Output
1                 0.82000000 3
5 1 plain         0.00000000 -0.20000000 -0.20000000 0.20000000 0.00000000
2 0.4 -0.5 1 -1
1 1 1 -1 -1
```

Row 2 is on the right side with 0.4, but the margin is 1, so it pays 0.6. Rows 3 and 4 are on the wrong side and pay 1.5 and 2. The mean over five rows is 0.82.

## Understand The Problem

- Side times score is positive when the model is right.
- A row at the margin or past it pays 0 and has slope 0.
- The mean always divides by `n`, not by the rows that pay.

> **Note:** The yes or no loss is never quite 0, so sure rows keep pulling a little. Here they fall silent, and only the hard rows shape the model.

## Coming Up With The Solution

### Example 1: three rows, margin 2, squared

Scores 3, 1.5 and 1, sides 1, 1 and -1. The gaps are -1, 0.5 and 3. The rows pay 0, 0.25 and 9, and the mean is 9.25 / 3 = 3.083333. The slopes are 0, -1 / 3 and 6 / 3 = 2.

**Why this example?** The row with the gap 3 pulls six times as hard as the row with the gap 0.5; in the plain form both would pull equally.

### Brute force

Write one rule for each side in a loop. It is right, but the two rules are easy to mix up, and Python runs every row.

### Optimal

Side times score turns both rules into one: larger is better. The gap is the margin minus that product, cut at 0. Its mean, or the mean of its square, is the loss, and the entries above 0 are the rows that pay. A small step of the score moves the gap by minus the side, and the square adds the factor twice the gap. Divide by `n`.

## Writing The Solution

Read the input, call `margin_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting right answers and calling it the loss. A row that is right by 0.1 still pays when the margin is 1.

**Right side first, enough distance second, silence after that.**
