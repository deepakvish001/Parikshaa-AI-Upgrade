## Problem

**For two ranges, find the smallest code with different counts, with both counts, or -1.**

```text
Input             Output
8 5               -1
5 2 9 2 5 9 9 4   2 2 0
1 3 4 6           9 0 1
1 4 5 8           -1
1 2 1 3           4 0 1
2 2 4 4
6 7 7 8
```

Files 1 to 2 are codes 5 and 2, and files 1 to 3 also have a 9, so the answer is 9 with counts 0 and 1.

## Understand The Problem

- A batch is a multiset: order does not matter.
- The two batches can have different sizes.
- A code absent from a batch has count 0 there.

> **Note:** Equal counts of two halves do not mean equal content, and the plain sum of codes can also match by chance.

## Coming Up With The Solution

### Example 1: a trap with equal sums

Compare codes 1 6 with codes 3 4. Both have two files and sum 7. With random weights, say 1 gets 80 and 6 gets 15, while 3 gets 42 and 4 gets 99, the sums are 95 and 141, so the walk sees the difference.

**Why this example?** It shows why the weights must be random and not the codes.

### Brute force

Count both batches for every comparison. With 15000 comparisons on 40000 files that is over a billion file visits.

### Optimal

Sort the different codes and keep a segment tree version per prefix. Each node stores the count of files and the sum of the random weights of their codes. A range is the difference of two versions, so both values can be subtracted. Two groups that differ have different weight sums except with a tiny chance. If the roots agree, print -1. Otherwise walk the four versions down: go left if the left halves differ, else the difference must be on the right. The leaf is the smallest code, and its counts are there.

## Writing The Solution

Read the input, call `firstDifference`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-batches-smallest-differing-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: comparing only how many files each half has.

**A random weight per value turns a multiset into one number that subtracts like a count.**
