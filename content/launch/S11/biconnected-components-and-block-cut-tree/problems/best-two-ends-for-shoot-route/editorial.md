## Problem

**Choose the two ends of a route so that the locations some route could use are worth the most.**

```text
Input           Output
7 7             19
4 2 3 9 1 6 2
1 2
2 3
3 1
3 4
3 5
5 6
3 7
```

With ends 4 and 6 every route goes 4, 3, 5, 6, which is 19. No other pair does better.

## Understand The Problem

- Open means at least one route without repeats uses it, not every route.
- `A` and `B` are your choice.
- The total can be 5 billion, so use 64-bit integers.

> **Note:** A road that is a dead end counts as a part with two locations.

## Coming Up With The Solution

### Example 1: two loops sharing one location

Loops 1-2-3 and 3-4-5 share location 3, all values 1. Choose A = 1 and B = 4. In the first loop you can go 1, 2, 3 and in the second 3, 5, 4, so all five are open. The total is 5, and location 3 is counted once.

**Why this example?** It shows that a whole loop becomes open and that the shared location must not be counted twice.

### Brute force

For every start, walk all routes without repeats and collect the locations that reach each end. The number of routes grows exponentially, so it only works for about ten locations.

### Optimal

Inside a biconnected block, for any two different entry and exit locations and any third location, some route visits it. So a route from A to B can use exactly the blocks on the A to B path of the block-cut tree. Give a block the sum of its values and a cut location minus its value. Now the answer is the heaviest path, and it ends at blocks. Weights are of both signs, so use a DP and not two far-point searches. Low-link finds the blocks: child `x` of `p` starts a new block when `low[x] >= tin[p]`. Going through vertices in reverse entry order, each block keeps its sum and its two best continuations, and each location keeps its best block below.

## Writing The Solution

Read the input, call `bestShoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-two-ends-for-shoot-route-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: joining only branches inside one block and forgetting two blocks that meet at a shared location.

**Some simple path uses a vertex exactly when its block is on the block-cut tree path.**
