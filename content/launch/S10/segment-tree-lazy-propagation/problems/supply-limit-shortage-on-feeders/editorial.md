## Problem

**Keep supply limits on ranges of feeders and report the total shortage of a range.**

```text
Input     Output
4 4       5
5 3 8 6   8
1 1 3 4
2 1 4
1 2 2 0
2 1 3
```

The first limit cuts 5, 8 down to 4, which gives 1 and 4. Later feeder 2 gets limit 0 and adds 3.

## Understand The Problem

- A new limit replaces the old one, it does not add to it.
- A feeder whose demand is at most its limit counts as 0, not as a negative number.
- Demands are fixed; only limits change.

> **Note:** A limit can go up, so the shortage of a range can fall as well as rise.

## Coming Up With The Solution

### Example 1: a raised limit

Take demands 2, 9, 6. Set limit 5 on all: shortages 0, 4, 1, total 5. Then set limit 8 on the last two: shortages 0, 1, 0, total 1. For a node with sorted demands 2, 6, 9 and limit 5, the demands above 5 are 6 and 9, so the answer is 15 - 2 × 5 = 5.

**Why this example?** One demand lies under the limit. It shows why the node must know how many demands are larger.

### Brute force

Keep a limit per feeder and walk the range for every operation. That is up to 450 million steps at the largest sizes.

### Optimal

A segment tree node that lies fully inside an update has one limit for all its feeders. Its shortage is the sum of `demand - v` over demands above `v`. Store the node's demands sorted, with prefix sums, once. A binary search finds how many are above `v`. The limit becomes a lazy tag that overwrites older tags of the children when pushed. A parent is the sum of its two children. Each operation costs O(log² n) and the sorted lists take O(n log n) memory.

## Writing The Solution

Read the input, call `shortage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:supply-limit-shortage-on-feede-run]]

The time complexity is O((n + q · log² n) + n log n) and the extra space is O(n log n).

Common mistake: Storing only the sum of demands in a node. Then feeders below the limit give negative shortage.

**When the updated value makes a node uniform, precompute enough to answer for any such value.**
