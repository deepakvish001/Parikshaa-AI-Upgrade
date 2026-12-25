## Problem

**Cut the canal tree into downward runs so that the total of `g[bottom] + s[bottom] * w[top]` is smallest.**

```text
Input         Output
5             36
1 1 2 2
10 2 3 1 4
5 1 2 3 1
50 4 10 1 6
```

The run from junction 1 goes through 2 to 5. Junctions 3 and 4 are left as runs of their own.

## Understand The Problem

- A run goes only downstream and never splits.
- It may stop at any junction, not only at an end.
- The price uses the hours of the top and the shed of the bottom.

> **Note:** The top and the bottom of a run give different parts of the price, so no greedy choice works from below.

## Coming Up With The Solution

### Example 1: a fork

Junction 1 feeds 2 and 3, and both are ends with `dp = 8` and `dp = 6`. A run from 1 into 2 leaves 3 alone, so its line at 2 has the extra 6. A run from 1 into 3 has the extra 8. A run of only junction 1 has the extra 14.

**Why this example?** It shows the hanging costs that each line must carry.

### Brute force

For every top try every bottom under it. On a long canal this is about 450 million pairs.

### Optimal

Let `dp[v]` be the cost of the subtree of v and `S` the sum of `dp` of its children. A bottom u gives the line `s[u] * x + g[u] + hanging`, asked at `x = w[v]`. When the bottom lies in child c, its line was right for c, and at v it also pays `S - dp[c]`. So each child's Li Chao tree gets that constant added lazily. Then merge the children's trees, add the line of v itself with intercept `g[v] + S`, and ask at `w[v]`. Merging Li Chao trees joins nodes of the same range and inserts the second line again.

## Writing The Solution

Read the input, call `desiltCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-tree-tractor-run-split-run]]

The time complexity is O(n log² W) at worst, O(n log W) amortized and the extra space is O(n log W).

Common mistake: passing up only each child's best bottom.

**A tree DP whose choice is a deep descendant often means one mergeable set of lines.**
