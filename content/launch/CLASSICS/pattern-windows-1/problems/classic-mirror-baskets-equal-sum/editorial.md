## Problem

**Find the fewest changes that give every facing pair one common total.**

```text
Input             Output
8 6               3
3 1 5 4 2 6 4 1
```

With total 6, the pair (4,2) costs nothing. The pairs (3,1), (1,4) and (5,6) cost one change each, so the answer is 3.

## Understand The Problem

- Facing pairs are independent once the total `t` is fixed.
- A changed basket must stay between `1` and `m`.
- The total can only be between `2` and `2m`.

> **Note:** The chosen total does not have to be the total of any pair you start with.

## Coming Up With The Solution

### Example 1: one pair and its cost line

Take `m` = 5 and the pair (4, 2). Totals 2 need two changes. From total 3 to total 10 one change is enough, except total 6, which needs none. So the costs from 2 to 10 are 2, 1, 1, 1, 0, 1, 1, 1, 1.

**Why this example?** It shows that the cost of one pair changes at only four places, however large `m` is.

### Brute force

Try every total and count the cost of every pair. That is up to 200000 totals times 50000 pairs, about 10 billion steps.

### Optimal

For a pair with `x ≤ y`, start with cost 2 everywhere. Lower it by 1 on `x + 1` to `y + m`, and by 1 more at `x + y`. A difference array stores each of these ranges in constant time: add at the start and undo after the end. One prefix sum over the totals gives the full cost of each total, and the smallest one is the answer.

## Writing The Solution

Read the input, call `fewestChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mirror-baskets-equal-s-run]]

The time complexity is O(n + m) and the extra space is O(m).

Common mistake: Forgetting to put the smaller value in `x`, which gives a wrong range.

**When each item changes its cost at a few points, sum the changes instead of the costs.**
