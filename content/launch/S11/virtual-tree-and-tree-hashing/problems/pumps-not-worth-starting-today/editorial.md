## Problem

**For each plan, count the listed pumps whose junction gets water from another listed pump no later than their own start.**

```text
Input            Output
4 2              2
1 2 3            0
2 3 4
2 4 2
3 1 0 3 10 4 5
2 3 0 4 0
```

In plan 1 the pump at junction 1 starts first and covers the other two. In plan 2 the two pumps start together and no water can reach the other one in no time.

## Understand The Problem

- A plan is a set of junctions, each with its own start minute.
- The pump's own water does not count: only other listed pumps can make it unnecessary.
- Water from a pump that is itself not needed still counts, and that changes no answer: whoever covers it arrives even sooner.

> **Note:** Arriving exactly at the start minute is enough.

## Coming Up With The Solution

### Example 1: a far early pump

Junctions 2, 3 and 4 lie in a line, with 1 metre between 2 and 3 and 10 metres between 3 and 4. Pumps 2 and 3 start at minute 100, pump 4 at minute 0. Pump 4 reaches junction 3 at minute 10 and junction 2 at minute 11, so two pumps are not needed.

**Why this example?** The closest neighbour of pump 3 is pump 2, and it does not help. The help comes from far away.

### Brute force

Walk the whole tree from every listed pump and check the others. That is `k · n` steps for one plan, 900000000 at the limits.

### Optimal

For each listed junction we need the smallest `start + distance` over all other listed pumps. Build the small tree: the listed junctions sorted by entry time, plus the lowest common ancestor of each two neighbours. Give each listed node its own start. In a bottom-up pass offer the best value of each child, plus the edge length, to the parent. In a top-down pass offer the parent's best value to the child, but take the second best when the best came from that child. Keep two values per node, each with its direction. A listed pump is not needed if its best value from a direction other than itself is at most its start.

## Writing The Solution

Read the input, call `countIdle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pumps-not-worth-starting-today-run]]

The time complexity is O((n + Σk) log n) and the extra space is O(n log n).

Common mistake: keeping only one best value per node. Then the node's own start travels up, comes back, and you compare a pump with itself.

**When a node must not see itself, keep the two best values that come from different sides.**
