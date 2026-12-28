## Problem

**Repair a program that should score a forest with, for each farm, only the trees that never learned from it.**

```text
Input     Output
1         0.333333 3
3 4 4 2
0 1 1 0
2 0 2 3
0 1 0 2
0 1 0 1
1 1 0 1
0 0 0 0
0 1 1 1
```

Three farms have a voter. Farm 1 is right, farms 2 and 3 are wrong, so the score is one in three. The broken program lets the other trees vote and says 0.5 over four farms.

## Understand The Problem

- A farm that is drawn twice by a tree is learned just as much as one drawn once.
- Every farm has its own set of voters.
- Without a voter there is no answer, so the farm leaves both parts of the share.

> **Note:** With as many draws as farms, a tree misses each farm with a chance near 0.37. So about a third of the forest votes for each farm, and with a hundred trees almost no farm is skipped.

## Coming Up With The Solution

### Example 1: one village, four trees

Trees 1 and 2 learned from farm A and say 1. Trees 3 and 4 did not and say 0 and 0. The truth is 1. The fair answer is 0, which is wrong. The broken program asks trees 1 and 2, and is proud of being right.

**Why this example?** Both groups of trees are certain, so it is easy to see whose votes were counted.

### Brute force

For every farm and tree, look for the farm in the tree's list. It is right, but it takes one Python step for each pair and for each search.

### Optimal

The table `seen` is filled correctly: `True` means that the tree learned from the farm. The counting line then keeps the votes where the table is `True`, and that is the wrong half. Turn the table around in that line. The rest already fits: count each class down the trees, leave out the farms with no votes, and compare.

## Writing The Solution

Read the input, call `honest_score`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T (m + n C)) and the extra space is O(T n).

Common mistake: Trusting a high score because the program runs. A number that beats the score on new farms by far is a sign that the answer leaked in.

**Whoever has seen the answer must not sit in the jury.**
