## Problem

**For two posts, find the first cable level at which they share a group whose sum is not negative.**

```text
Input     Output
3 2 3     4
2 -1 -5   0
1 2 4     -1
2 3 9
1 2
1 1
2 3
```

In sample 1 posts 1 and 2 are lit at level 4. Post 3 only joins at level 9, and by then the sum is negative.

## Understand The Problem

- All cables of one rating switch on at the same moment.
- Being lit is not kept: a bigger group can be dark again.
- So searching the levels by halving does not work.

> **Note:** The groups over all levels form a forest. Only about 2n of them exist, so they can all be checked once.

## Coming Up With The Solution

### Example 1: a helper and a drain on the same rating

Posts 0, 5 and -9, with cables 1-2 and 2-3 both rated 7. Adding them one by one would pass a group {1, 2} with sum 5, but that group never exists: at level 7 all three join with sum -4, and at level 0 posts 1 and 2 are apart. So the question `1 2` has answer -1.

**Why this example?** It shows why a merge inside one rating must not be counted.

### Brute force

For each question walk the group at every level. It costs about q times m times n steps, far too much for 20000.

### Optimal

Sort the cables and merge with a disjoint set, making a new node for every real merge, with its rating and sum. A node is a finished group if it has no parent or its parent has a larger rating. Going from the root down, each node takes its parent's answer, and replaces it by its own rating if it is finished and lit, because a lower node means a lower level. Two posts share exactly the groups from their lowest common ancestor upwards, so the answer stored there is the result. Binary lifting finds that ancestor.

## Writing The Solution

Read the input, call `firstLevels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-posts-steady-power-level-run]]

The time complexity is O((n + m + q) log n + m log m) and the extra space is O(n log n).

Common mistake: returning the level where the posts first meet without looking higher, or counting a half switched rating.

**Turn the levels into a tree, then the question is about one path to the root.**
