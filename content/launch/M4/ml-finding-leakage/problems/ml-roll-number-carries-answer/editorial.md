## Problem

**Find the wheel size whose remainders tell the most about the wing, when every student is guessed from the others.**

```text
Input               Output
1                   3 1.000000 0.666667
6 4
10 11 12 13 14 15
1 0 0 1 0 0
```

For m = 3 each group is a pair with one wing, so all six guesses are right. The plain guess is always wing 0 and is right for 4 of 6.

## Understand The Problem

- A student never votes for himself.
- A lone student has no guess and counts as wrong, even if his wing is 0.
- Two ties are possible: between wings, and between values of m. Both go to the smaller number.

> **Note:** The gap between the best and the plain share is the warning: a roll number should tell nothing.

## Coming Up With The Solution

### Example 1: one wheel by hand

Rolls 1, 4, 7, 2 with wings 0, 0, 1, 1 and m = 3. Remainder 1 holds three students with wings 0, 0, 1. For roll 1 the others are 0 and 1, a tie, so the guess is 0: right. Roll 4 is the same. Roll 7 sees 0 and 0: wrong. Roll 2 is alone: wrong. The share is 2 / 4 = 0.5.

**Why this example?** It has a tie, a lost vote and a lone student in one small group table.

### Brute force

Compare every student with every other for each m. With 60,000 students and 499 values of m that is far beyond any time limit.

### Optimal

The guess depends only on the counts of wings in the group. Give each student one cell number, remainder times the number of wings plus wing, and count all cells in one pass. Students of the same cell see the same others, so decide once: take 1 off the cell and check that its wing still wins the row and is not empty. Then add the whole cell.

## Writing The Solution

Read the input, call `best_wheel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(top * (n + top)) and the extra space is O(n + top).

Common mistake: Letting a student vote for himself. With a large m nearly everybody is alone, so the share climbs to 1 and the largest m wins, though it learnt nothing.

**Judge a group by its other members, and an ID by what its remainders give away.**
