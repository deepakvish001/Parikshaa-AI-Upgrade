## Problem

**Who wins each match when ties go to the junior, and which match holds the earliest highest score?**

```text
Input   Output
1       1 2
3 2     2
40 12
25 60
10 33
```

In match 1 the scores are 40, 25 and 10, so batter 1 wins; in match 2 batter 2 wins with 60, which is also the highest score of all.

## Understand The Problem

- A column is one match, so winners are found along `axis=0`.
- Batter and match numbers start at 1, not 0.

> **Note:** the two tie rules point in opposite directions.

## Coming Up With The Solution

### Example 1: a tie at the top

One match has scores `6, 9, 9`. Reversed they read `9, 9, 6`, and `argmax` says position 0. With 3 batters, 3 − 0 is batter 3, the most junior of the two who scored 9.

**Why this example?** a plain `argmax` would have said batter 2.

### Brute force

For every match walk down the batters, replacing the winner whenever a score is at least the current top. Using "at least" makes later batters win ties. It is right but loops over every cell in Python.

### Optimal

`argmax(axis=0)` returns one row position per column, always the first among equals. Reversing the rows turns "last" into "first", and `n - position` converts it straight to a batter number counted from 1. For the best match take the maximum of each column and then `argmax` of that list, which already prefers the earliest.

## Writing The Solution

Read the input, call `awards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * m) and the extra space is O(m).

Common mistake: reversing both tie rules together, or judging the best match by team totals.

**`argmax` always means the first maximum; arrange the data so that first is what you want.**
