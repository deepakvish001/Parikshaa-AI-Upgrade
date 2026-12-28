## Problem

**For each stall, find the row number of the depot with the smallest squared distance.**

```text
Input   Output
1       0 1 0
3 2
0 0
5 1
2 0
1 0
4 0
```

The second stall is 17 away from depot 0 and 2 away from depot 1, both squared, so it goes to depot 1; the other two are closer to depot 0.

## Understand The Problem

- The answer is a row number counted from 0, not a distance.
- There is one answer for each stall, in the order of the stalls.
- When depots are equally close, the lowest row number wins.

> **Note:** Taking the square root keeps the order of the distances the same, so it changes no answer. It only costs time and brings in rounding, which can spoil a tie.

## Coming Up With The Solution

### Example 1: one stall, three depots

The stall is at (4, 1) and the depots at (1, 1), (4, 5) and (6, 2). The squared distances are 9, 16 and 5. The smallest is 5, so the answer is 2.

**Why this example?** The three depots differ in x only, in y only and in both, so each part of the sum is used.

### Brute force

Take each stall and walk over all depots, keeping the closest so far. That is n times k small steps, about 2 million at the limit, which plain Python can still do, only slowly.

### Optimal

Let NumPy do the same steps in one go. Give the stalls the shape `(n, 1, 2)` and the depots `(1, k, 2)`; the difference then has one entry for every pair. Square it and add over the last axis to get a table of `n` rows and `k` columns. The first smallest place in each row is the answer.

## Writing The Solution

Read the input, call `nearest_depot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Searching along the wrong axis. That gives one stall for each depot, and with equal `n` and `k` the shape does not warn you.

**Make the table of all pairs, then read the smallest place in every row.**
