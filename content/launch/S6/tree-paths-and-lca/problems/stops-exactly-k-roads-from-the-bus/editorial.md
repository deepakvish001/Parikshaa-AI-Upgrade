## Problem

**List, in increasing order, all stops exactly k roads from stop s.**

```text
Input                         Output
12                            2 6
8 3 9 4 1 6 2 -1 -1 -1 -1 7
4 4
```

In sample 1 stop 4 has parent 3, which has parent 8. Going 4, 3, 8, 9 is three roads, and stop 9 has the children 6 and 2. They are 4 roads away, printed as 2 6 in order.

## Understand The Problem

- Distance counts roads, and every road goes both ways.
- A wanted stop may lie above `s` or in another branch.
- With `k = 0` the answer is `s` itself.

> **Note:** Left and right links only lead downwards. Without a link upwards you can never reach the other branches.

## Coming Up With The Solution

### Example 1: a neighbour ring

Take `1 2 3 4 5 6 7`, s = 2, k = 2. Round 1 reaches 1, 4 and 5, the parent and both children. Round 2 goes on from them: from 1 to 3, and nothing new from 4 and 5. Stop 2 is not counted again. The answer is 3.

**Why this example?** The only answer is found by going up first. A search that goes only down would report nothing.

### Brute force

For each stop, find the number of roads to `s` on its own and compare with `k`. On a long line this is about 10^8 steps for 10^4 stops.

### Optimal

Walk the tree once and note, for each stop, everyone joined to it: parent and children. Then treat it as a map. Start with `s`, and in each round move to all neighbours not seen before. After `k` rounds the current group is the answer; sort it. Each road is looked at twice, so the spread is O(n).

## Writing The Solution

Read the input, call `stopsAway`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stops-exactly-k-roads-from-the-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the seen set. Then the spread walks back to where it came from and reports near stops.

**Parent links turn a tree into a map you can walk in every direction.**
