## Problem

**For every subtree, find the smallest difference of two call numbers and how many pairs have it.**

```text
Input      Output
4          2 2
1 1 3      0 0
8 2 10 6   4 1
           0 0
```

In sample 1 the root has 2, 6, 8 and 10. The pairs (6, 8) and (8, 10) differ by 2, and no pair is closer, so the answer is `2 2`.

## Understand The Problem

- All numbers are different, so `d` is at least 1 when a pair exists.
- Two sorted neighbours are the only pairs that can reach the minimum.
- A subtree with one file prints `0 0`.

> **Note:** Parents have smaller numbers than their children, so the loop from `n` down to `1` finishes children first.

## Coming Up With The Solution

### Example 1: a number that splits the closest pair

The set 10, 20, 30 has d = 10 and k = 2. Add 15. The pair (10, 20) is no longer a neighbouring pair, but the new gaps are 5 and 5. So d becomes 5 with k = 2, and the old count does not matter.

**Why this example?** It shows that removing a split pair needs no special work.

### Brute force

Sort the numbers of every subtree. In a chain of 50000 sections this handles about 1.25 billion numbers.

### Optimal

Keep for each section an ordered set and its `d` and `k`. Take over the largest set together with its `d` and `k`, and insert the numbers of the other sets one at a time. Any pair that is closest in the end is a neighbouring pair when its second number arrives, so checking the predecessor and successor finds it. A split pair had a larger gap than both new pairs: if it had the best gap `d`, the new gaps are below `d` and reset the count. Each gap below `d` sets `k = 1`, an equal gap adds 1. The smaller set's own `d` and `k` are not used, since its pairs are found again during insertion. A number moves at most about 16 times.

## Writing The Solution

Read the input, call `closestPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closest-call-numbers-in-each-s-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: adding the two counts of the sets and then inserting anyway, which counts the same pairs twice.

**One new value creates at most two candidate pairs, its two neighbours.**
