## Problem

**Add up the points from all the matches.**

```text
Input   Output
4       7
2 1
0 0
1 3
4 0
```

The scores are 2 to 1, 0 to 0, 1 to 3 and 4 to 0. They give 3, 1, 0 and 3 points, so the total is 7.

## Understand The Problem

- `n` is the number of matches.
- On every line the first number is your team's goals.
- A loss adds nothing.

> **Note:** Only the comparison of the two numbers matters, not how large the difference is.

## Coming Up With The Solution

### Example 1: a three match week

Take the scores 5 to 4, 1 to 1 and 0 to 6. The first is a win, so the total is 3. The second is a draw, so the total is 4. The third is a loss, so it stays 4.

**Why this example?** Each of the three results appears once, so all the branches run.

### Brute force

Count the wins and the draws in two separate passes over the stored scores, then compute the total. It is correct but keeps every score.

### Optimal

Start the total at 0. For each match read the two numbers. If the first is larger, add 3. Else if they are equal, add 1. Otherwise do nothing. Print the total after the loop.

## Writing The Solution

Read the input, call `teamPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:football-team-points-from-goal-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing two separate `if` lines with `>=`, so a draw gets more points than it should.

**A chain of if and else if runs only one branch.**
