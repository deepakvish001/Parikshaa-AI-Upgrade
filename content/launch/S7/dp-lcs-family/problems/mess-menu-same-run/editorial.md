## Problem

**Find the longest stretch in a row that both lists have, and where it starts in the first.**

```text
Input   Output
abcab   3 1
cabc
```

The lists are abcab and cabc. Both abc and cab, of length 3, are in the second list. abc starts at position 1 and cab at position 3, so we print 3 1.

## Understand The Problem

- The stretch must be in a row in both lists.
- Only the position in the first list is printed, counted from 1.
- With nothing in common, print `0 0`.

> **Note:** "In a row" is the key difference from keeping letters in order with gaps.

## Coming Up With The Solution

### Example 1: a match broken in the middle

Take `poha` and `upoma`. The letters p and o match in a row, giving length 2. Then h meets m and fails, so the length falls back to 0. Later a matches a, length 1. The answer is length 2, starting at position 1.

**Why this example?** The last letter a also matches, but it cannot be joined to po, because a mismatch lies between.

### Brute force

Try every pair of starting places and walk forward while the letters match. In the worst case, with all letters equal, this is about a billion steps.

### Optimal

Let `run[i][j]` be the length of the matching stretch that ends at letter `i` of `a` and letter `j` of `b`. If the letters are equal, it is `run[i-1][j-1] + 1`. Otherwise it is 0. Keep the largest value seen and its start, `i - run + 1`. Rows are visited in order of `i`, so changing only on a strictly larger value keeps the smallest start. One row of memory is enough.

## Writing The Solution

Read the input, call `sameRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-menu-same-run-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: copying the larger neighbour on a mismatch. That counts dishes that are not in a row.

**For a stretch in a row, a mismatch resets the count to zero.**
