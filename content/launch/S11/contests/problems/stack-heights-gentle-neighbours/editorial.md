## Problem

**Choose one height per place, respecting each pair's limit, with the smallest total of building and ramp costs.**

```text
Input     Output
2 3 1     2
0 5 9
9 5 0
1 2 1 2
```

Sample 1 builds the first place at 0 and the second at 2, the two free heights, and pays 2 for the ramp.

## Understand The Problem

- Costs per height follow no rule, so no convex trick applies.
- A pair both limits the difference and charges for it.
- Equal heights everywhere is always allowed, so an answer exists.

> **Note:** A difference of heights equals the number of levels x where exactly one of the two stacks reaches x.

## Coming Up With The Solution

### Example 1: three places in a line

Take heights 0, 2 and 2 for a line of three places with w = 1. Level 1 is reached by the second and third, level 2 as well. Only the first pair is split, once at each level, so its ramp is 2.

**Why this example?** It shows that the ramp cost is counted level by level.

### Brute force

Try all k^n choices. With 40 places and 12 heights this is hopeless.

### Optimal

Make k − 1 nodes per place, node x meaning "height at least x". The chain source, node 1, ..., node k − 1, sink has capacities cost[0], ..., cost[k−1], with infinite edges backwards so it is cut only once. For a pair, join node x of both with capacity w in both directions: it is cut for every level where only one reaches. For the limit add an infinite edge from node x of one to node x − d of the other, both ways round. The minimum cut is the answer.

## Writing The Solution

Read the input, call `cheapestHeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stack-heights-gentle-neighbour-run]]

The time complexity is O(V² E) with V = n · k, far less in practice and the extra space is O(n · k + m · k).

Common mistake: giving the ramp edge only one direction.

**Ordered labels with pairwise absolute differences become a cut over chains.**
