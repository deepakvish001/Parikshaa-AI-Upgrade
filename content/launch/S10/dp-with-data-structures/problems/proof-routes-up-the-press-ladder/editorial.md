## Problem

**Choose upward paths that share no worker so that their total pay is as large as possible.**

```text
Input    Output
4 3      17
1 2 2
3 1 10
4 4 7
2 2 9
```

The path 3, 2, 1 pays 10 and leaves worker 4 free for 7, so the total is 17.

## Understand The Problem

- An offer goes from a junior straight up to a senior.
- Two offers may not share even one worker.
- A worker may stay idle.

> **Note:** When an offer ends at `v`, everything hanging beside its path is still free and independent.

## Coming Up With The Solution

### Example 1: a chain with one side branch

Path 3, 2, 1 takes the offer, and worker 4 reports to 2. His own team, worth 7, is added to the pay 10.

**Why this example?** It shows the sum of the teams that hang off a chosen path.

### Brute force

Try every set of offers. With 30000 offers that is impossible; even climbing each path costs 600 million steps.

### Optimal

Let dp[v] be the best in v's team and S[v] the sum of dp over its children. Without an offer ending at v, dp[v]=S[v]. With offer u to v: w + S[v] + the sum of S[y]-dp[y] over the path nodes y below v. Workers are handled from n down to 1, so children come first. After v is done, add S[v]-dp[v] to every node of its subtree, using Euler positions and a Fenwick tree with range add. A point query at u then gives the whole path sum, because only finished ancestors below v cover u.

## Writing The Solution

Read the input, call `bestRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:proof-routes-up-the-press-ladd-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: forgetting the teams that hang lower on the path, or keeping totals in 32 bits.

**A path sum from a node upward becomes a point query if each value is added to its whole subtree.**
