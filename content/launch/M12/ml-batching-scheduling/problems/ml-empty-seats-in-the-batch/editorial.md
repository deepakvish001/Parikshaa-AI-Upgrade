## Problem

**Find what share of the batch tables is empty, in the given order and after sorting by length.**

```text
Input     Output
1         0.272727 0.111111
4 2
2 6 3 5
```

As given both batches mix a short and a long request, so 6 of 22 slots are empty; sorted, only 2 of 18 are.

## Understand The Problem

- Each batch is as wide as its own longest request, not the longest of all.
- A short last batch has fewer rows, not empty ones.
- The share is one division over all batches together.

> **Note:** Real servers do not sort everything, since a request must not wait for ever. They group requests of nearly equal length that are waiting now.

## Coming Up With The Solution

### Example 1: five requests in batches of two

Lengths 1, 7, 2, 6, 4 with `b` = 2. As given the tables have 14, 12 and 4 slots: 30 in all. The tokens are 20, so the share is 10/30. Sorted: 1, 2, 4, 6, 7 gives 4, 12 and 7 slots: 23, so 3/23.

**Why this example?** It has a short last batch, and it holds a different request in each order.

### Brute force

Walk over every row of every batch and add up the gap to the longest row. This is right, but a Python loop does all the work.

### Optimal

The real tokens never change, so only the slots matter. `np.maximum.reduceat` gives the longest length of each block when it gets the places where blocks start. Multiply by the rows of each block, add up, take away the tokens and divide. Then do the same on a sorted copy.

## Writing The Solution

Read the input, call `empty_share`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Taking the mean of the shares of the batches. A tiny table would then weigh as much as a huge one.

**A batch is as slow as its longest row, so put similar rows together.**
