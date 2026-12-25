## Problem

**Count the red and blue colourings in which birds that ever meet differ.**

```text
Input   Output
4 10    4
1 4
3 6
9 2
7 7
```

Birds 1, 2 and 3 form one group and bird 4 another, so the answer is 2 times 2.

## Understand The Problem

- A stay is a stretch on a circle of days.
- One shared day is enough to force two colours.
- With `b < a` the stay goes over the new year.

> **Note:** Three birds on one day can never be coloured with two colours.

## Coming Up With The Solution

### Example 1: a ring of three

In a year of 9 days take stays 1 to 4, 4 to 7 and 7 to 1. Every pair meets, but no day has all three. Red and blue around the ring fail on the third bird, so the answer is 0.

**Why this example?** It shows that counting birds per day is not enough.

### Brute force

Compare all pairs and try all colourings. The pairs alone are 800 million.

### Optimal

If some day has three birds, print 0. Otherwise cut each stay over the new year into two pieces and sort all pieces by first day. At most one earlier piece is still open when a new one starts, and they are the only new meeting. So there are at most 2n meetings. Join them in a DSU that stores the colour parity to the root: a join inside one group with equal parity is a contradiction. Each group of the end has 2 colourings, so the answer is 2 to the number of groups.

## Writing The Solution

Read the input, call `countRingings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-ring-colours-round-the-yea-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the odd ring around the year.

**A small overlap limit makes the meeting graph small.**
