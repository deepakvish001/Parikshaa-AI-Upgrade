## Problem

**Find the first number of opened lanes after which one region sells all k kinds.**

```text
Input       Output
5 3 5       4
1 2 1 3 2
1 2
3 4
2 1
3 5
2 3
```

In sample 1 the regions after three lanes hold kinds {1, 2}, {1, 3} and {2}. The fourth lane joins stall 5 to the region {3, 4}, which gets all three.

## Understand The Problem

- Lanes only join regions, they never split them, so the answer is a single first moment.
- A region is good when it has all k different kinds; two stalls of one kind count once.
- With k = 1 every stall alone is already good, so the answer is 0.

> **Note:** Knowing only the number of kinds in each region is not enough to join two regions.

## Coming Up With The Solution

### Example 1: a kind on both sides

Take 4 stalls with kinds 2, 2, 1, 1 and k = 2. Lane 1-2 makes a region with kind 2 only. Lane 3-4 makes a region with kind 1 only. Lane 2-3 joins them, and now the set is {1, 2}. The answer is 3.

**Why this example?** Two regions of the same kind show that sizes of regions say nothing about the kinds.

### Brute force

After each lane search all regions again and count the kinds. With 40000 lanes that is more than a billion steps.

### Optimal

Union-find tells which region each stall is in. Give each root the set of its kinds. When a lane joins two different regions, add the smaller set into the larger one. A kind then moves into a set at least twice as large each time, so it moves about 16 times at most. The first lane that makes a set of size k is the answer.

## Writing The Solution

Read the input, call `firstLane`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-lanes-first-full-menu-wal-run]]

The time complexity is O((n log n + m) · α(n)) and the extra space is O(n).

Common mistake: adding the two numbers of kinds, or copying the larger set into the smaller one, which becomes quadratic.

**Merge small into large, and the total work stays near n log n.**
