## Problem

**Find the longest route that has at most `k` old pipes.**

```text
Input     Output
5 1       16
1 2 5 0
2 3 7 1
3 4 4 0
4 5 9 1
```

Routes through all four pipes use two old pipes. Stopping at junction 4 keeps one old pipe and gives 16 metres.

## Understand The Problem

- A route is any simple route between two junctions.
- Only old pipes count against `k`; new pipes are free.
- The answer is a length in metres, at least 0.

> **Note:** An arm that already has more than `k` old pipes can never be part of a good route.

## Coming Up With The Solution

### Example 1: a fork

Junction 1 has three arms: 6 m new, 9 m old, and 7 m old, with `k = 1`. Arm 6 is stored first. Arm 9 uses the one allowed old pipe, so it may join only arms with no old pipe: 9 + 6 = 15. Arm 7 may also join only arm 6: 13. The answer is 15, not 9 + 7.

**Why this example?** It shows that the two arms share one budget.

### Brute force

Walk the tree from every junction and keep the longest route inside the budget. With 40000 junctions this is 1.6 billion steps.

### Optimal

Fix the centroid of the tree. Every route either passes through it or lies inside one branch. For routes through it, go branch by branch. For each junction of the branch you know its arm length and old count `o`. Ask a prefix maximum tree for the longest earlier arm with at most `k - o` old pipes. After the whole branch is asked, add its arms. Then delete the centroid and do the same in every branch.

## Writing The Solution

Read the input, call `longest_run`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-flush-run-few-old-pipe-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: adding a branch's arms before asking for them, which glues two arms that share a pipe.

**Two halves that share a budget meet at a centroid, and a prefix maximum finds the partner.**
