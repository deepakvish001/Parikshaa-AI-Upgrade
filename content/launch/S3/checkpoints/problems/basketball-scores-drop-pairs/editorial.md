## Problem

**Count the pairs of matches where the earlier score is exactly `k` above the later one.**

```text
Input          Output
6 3            5
10 7 9 7 4 6
```

For k = 3, the score 10 pairs with both later 7s, each 7 pairs with the later 4, and 9 pairs with 6. That is 5 pairs.

## Understand The Problem

- The order matters: the higher score must come first.
- Equal scores at different matches are counted separately.
- With `k = 0` any two equal scores form one pair.

> **Note:** A rise of `k` is not a drop, so it is never counted.

## Coming Up With The Solution

### Example 1: repeated scores with a small gap

Take k = 2 and scores 6, 6, 4. The first 6 finds nothing. The second 6 looks for 8 and finds nothing. The 4 looks for 6 and finds two of them. The answer is 2.

**Why this example?** Two equal earlier scores must both count, so a set is not enough and a count is needed.

### Brute force

Try every pair `i < j`. With n = 80000 that is about 3.2 billion pairs, which is too slow.

### Optimal

Think of `j` as fixed. The partner must be `score[j] + k` and must lie before `j`. So walk from left to right with a map of the counts of the scores already seen. First add the count of `score[j] + k` to the answer, then increase the count of `score[j]`. Each match costs one lookup and one update. The answer can be about 3·10^9, so use a 64-bit total.

## Writing The Solution

Read the input, call `countDrops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:basketball-scores-drop-pairs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: recording the score before looking it up. With `k = 0` each match then pairs with itself.

**For pairs with an order, look up the past, then add the present.**
