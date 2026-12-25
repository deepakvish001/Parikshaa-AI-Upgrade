## Problem

**Choose exactly `k` disjoint pairs of farms, each at most two roads apart, with the largest gains minus tolls.**

```text
Input       Output
5 2         17
4 1 6 8 5
1 1
1 2
2 1
2 3
```

Farms 1 and 3 give 8, farms 4 and 5 give 9. Using the best pair, 1 and 4 with 10, leaves only 4 for the second pair.

## Understand The Problem

- Close pairs are parent and child, two children of one farm, or a farm and its grandparent.
- `k` is exact, even when a pair lowers the total.
- A road is paid once by every pair that uses it.

> **Note:** Two farms with the same parent never need the parent itself, so it stays free for another pair.

## Coming Up With The Solution

### Example 1: a line of four

Gains 9, 9, 9, 9, tolls 0, 0, 5. The pairs (1, 3) and (2, 4) pay 5, and so do (1, 2) and (3, 4). For `k = 2` the answer is 36 - 5 = 31, for `k = 1` it is 18. The second pair adds only 13.

**Why this example?** The gains 18 and 13 fall. This is what the fee needs.

### Brute force

A tree table with the number of pairs as an index. For 40000 farms this is billions of steps.

### Optimal

Pairs form a matching in the graph of close farms, and the best value of a matching of size `k` is concave in `k`. So search a fee per pair. For one fee a farm keeps four numbers: is the count of seeking children even or odd, and does a grandchild pair with the farm itself. Two seeking children pay their own roads, so they can be matched in any order. Each partner pays half the fee; doubled money keeps it whole.

## Writing The Solution

Read the input, call `bestPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-farms-share-machines-run]]

The time complexity is O(n log(n · max toll + max gain)) and the extra space is O(n).

Common mistake: giving back the fee for the pairs the plan found instead of `k`. On a tie the two differ.

**Concave in the count, simple without the count: put a fee on it.**
