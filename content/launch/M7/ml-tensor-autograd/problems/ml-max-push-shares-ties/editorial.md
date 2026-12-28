## Problem

**Give a sheet a maximum over any axes and a push that hands the slope back to the winners.**

```text
Input         Output
1             7.000000 5.000000
2 2 3 1       0.000000 0.500000 0.500000 0.000000 0.000000 10.000000
4 7 7 2 1 5
1 drop
1 10
```

In the row 4, 7, 7 two numbers win, so each gets half of the slope 1; in the row 2, 1, 5 only the 5 wins and takes the whole 10.

## Understand The Problem

- A group is all the numbers that share the same place on the axes that remain.
- `axis` can be nothing, one axis or several, and negative ones count from the end.
- The slopes of all questions add up on one sheet.

> **Note:** At a tie the maximum has a corner and no single derivative. Sharing equally is a choice; its sum over the group is always the slope that came in.

## Coming Up With The Solution

### Example 1: two teams, one tie

The sheet has the rows 6, 2 and 6, 9. Take the maximum over axis 0 with seed 8 and 3. Column one holds 6 and 6: two winners, 4 each. Column two holds 2 and 9: the 9 gets 3. The slopes are 4, 0 and 4, 3.

**Why this example?** One column has a tie and the other has none, so one count for the whole sheet would be wrong.

### Brute force

Visit each place, find its group and compare. With 200 questions on 50,000 numbers this is 10 million slow steps, and the bookkeeping of places is easy to get wrong.

### Optimal

Take the maxima with the reduced axes kept at length 1. Then `value == top` marks the winners of every group at once, and a sum of the marks over the same axes counts them. In the push, reshape the incoming slope to that same shape: it does not matter whether the caller kept the axes. Marks times slope over count is added to the sheet.

## Writing The Solution

Read the input, call `max`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · N) and the extra space is O(N).

Common mistake: Using the place of the first maximum. It looks right until two numbers are equal, which happens all the time with rounded or clipped data.

**The winners take the slope, and equal winners take equal parts.**
