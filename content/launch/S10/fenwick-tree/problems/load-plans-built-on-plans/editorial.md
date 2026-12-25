## Problem

**Give range totals of loads in any of the plans.**

```text
Input   Output
3 3 4   12 15 16 11
5 2 4
0 1 9
1 3 1
0 2 7
2 1 3
1 1 3
3 1 3
0 1 3
```

Plan 1 changes house 1 to 9, plan 2 also changes house 3 to 1, and plan 3 is made from plan 0. So the four answers are 12, 15, 16 and 11.

## Understand The Problem

- Plan `k` differs from its parent `p` in one house only.
- A parent always has a smaller number.
- Questions may name any plan, and all come after all plans.

> **Note:** A plan is not the one before it in number. It may come from a much older plan.

## Coming Up With The Solution

### Example 1: a small branch

Start with loads 4 and 4. Plan 1 sets house 1 to 1. Plan 2 is made from plan 1 and sets house 2 to 1. Plan 3 is also made from plan 1 and sets house 1 to 9. Plan 3 is 9 and 4, not 9 and 1.

**Why this example?** It shows that a sibling's change must not stay.

### Brute force

For each question copy the loads and replay the changes from plan 0 down to `v`. A long chain makes this about 400 million steps.

### Optimal

Draw an edge from `p` to `k`: the plans form a tree rooted at 0. Walk it depth first with one array and one Fenwick tree. On entering plan `k`, remember the old load of house `h`, set `x` and update the tree. Answer the questions of `k` with two prefix sums. When the walk has finished all children of `k`, put the old load back. Use your own stack, because the tree can be 20000 deep.

## Writing The Solution

Read the input, call `planTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:load-plans-built-on-plans-run]]

The time complexity is O(n + (m + q) log n) and the extra space is O(n + m + q).

Common mistake: restoring the load of plan 0 instead of the load just before the change.

**When all versions are known ahead, walk their tree and undo on the way back.**
