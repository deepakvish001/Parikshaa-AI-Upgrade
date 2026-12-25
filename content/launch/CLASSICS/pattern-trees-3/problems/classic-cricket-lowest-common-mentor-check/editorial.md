## Problem

**Find the jersey of the lowest player in the chains of both a and b, or print -1 if a number is missing.**

```text
Input    Output
6 18 7   45
10 2 3
45 4 5
33 6 0
18 0 0
7 0 0
99 0 0
```

Jerseys 18 and 7 hang directly under jersey 45. Their chains are 18, 45, 10 and 7, 45, 10, and the lowest shared player wears 45.

## Understand The Problem

- The chart is a tree, so two players always share at least player 1.
- The answer is -1 only when a number is missing.
- With `a` equal to `b`, the answer is that player, if the number exists.

> **Note:** Finding one of the numbers proves nothing about the other, so stopping at the first match is wrong.

## Coming Up With The Solution

### Example 1: a missing partner

Take top 5 with 6 on the left and 4 on the right, and ask for 6 and 9. The report of 6 is 1, the report of 4 is 0, and 5 combines them to 1. No report reaches 3, so the answer is -1.

**Why this example?** It looks as if 6 should be returned, but 9 is not on the chart at all.

### Brute force

For every player, search everything below for both numbers. On one long chain of 40000 players this is about 800 million steps.

### Optimal

List the players from the top down, then read the list backwards so that juniors come before their mentor. Each report is the OR of the two junior reports and the player's own flags. The first report equal to 3 belongs to the lowest common player. If none reaches 3, a number was missing.

## Writing The Solution

Read the input, call `commonMentor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cricket-lowest-common-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: returning a player as soon as one number matches, or using recursion on a chain of 40000.

**Ask each subtree what it holds; do not guess from the first match.**
