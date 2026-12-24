## Problem

**Choose the branch where carrying all crates costs the least.**

```text
Input       Output
5           2 20
1 2 1 4 3
1 2
1 1
2 3
2 1
```

Branch 1 costs 34. Moving to branch 2 brings 9 crates 2 closer and takes 2 crates 2 farther, giving 20, the best.

## Understand The Problem

- `crates[i]` is the weight of branch `i`.
- The road of branch `i` leads to a lower numbered branch `p`.
- Ties go to the smallest number.

> **Note:** Parents have smaller numbers, so plain loops can walk down and up the tree.

## Coming Up With The Solution

### Example 1: moving over one road

Say all crates are 10 and the store room's neighbour across a road of length 3 has 7 crates behind it. Moving there makes 7 crates 3 closer and 3 crates 3 farther: the cost changes by 3 · (10 − 14) = −12.

**Why this example?** It shows that one move needs only two numbers, not a new walk.

### Brute force

For every branch, walk the whole tree and add crates times distance. With 50000 branches that is 2.5 billion steps.

### Optimal

First loop from branch 2 upwards to get each distance from branch 1 and add the cost there. Loop downwards to add each branch's crates into its parent. Then go upwards again: moving the store room from `p` to its child `v` brings `sub[v]` crates `w` closer and sends `W − sub[v]` crates `w` farther, so `cost[v] = cost[p] + w · (W − 2·sub[v])`.

## Writing The Solution

Read the input, call `bestBranch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-store-room-least-book-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using int for the costs, or writing `W − sub[v]` in the formula.

**In a tree, reuse the neighbour's answer: only what crosses the road changes.**
