## Problem

**For each range of roads, place policemen so that every road has exactly one, as cheaply as possible.**

```text
Input       Output
5 5 2       3
5 1 6 3 2   8
1 2
2 3
4 5
3 1
3 4
1 3
2 5
```

Roads 1 to 3 give two groups. The first costs min(5 + 6, 1) = 1 and the second min(3, 2) = 2, so 3. Roads 2 to 5 give one group: min(6 + 2, 5 + 1 + 3) = 8.

## Understand The Problem

- "Exactly one end" means that the two ends of a road are always different: one has a policeman, the other has none.
- So one crossing decides its whole group. A group has two ways, and the groups do not touch each other.
- A ring with an odd number of roads makes the visit impossible.

> **Note:** A crossing without a visited road costs 0, because it stays empty.

## Coming Up With The Solution

### Example 1: two groups that meet

Take costs 4, 1, 3, 9 and roads 1-2, 3-4, 2-3. After two roads the cost is 1 + 3 = 4. Road 2-3 joins the groups. Now 2 and 4 are on one side (10), and 1 and 3 on the other (7). The cost goes from 4 to 7.

**Why this example?** The new cost is not made from the two old minimums. We need both sums of a group, and after a join we cannot simply subtract to go back.

### Brute force

Colour the graph again for each visit. That is 40000 visits with up to 12000 roads, close to 500 million slow steps.

### Optimal

Keep a union-find where each crossing knows if it is on the same side as its parent, and each root keeps the cost of both sides. Join the smaller group into the larger one, with no path compression, so a join can be undone. Take the visits of one block of `l`, sorted by `r`. Roads after the block are added and stay. The roads from `l` to the end of the block are added for one visit, written in a log, and taken back in the opposite order.

## Writing The Solution

Read the input, call `guardCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-policeman-per-road-inspect-run]]

The time complexity is O((n + m) · √q · log n) and the extra space is O(n + m + q).

Common mistake: taking back a join without its side change. The two sums of the larger group are then wrong for all later visits.

**If adding is easy and removing is hard, arrange the questions so that you only undo.**
