## Problem

**Choose the order of opening so that the total number of sacks checked is smallest.**

```text
Input   Output
3 2     13
4 1 3
1 2
2 3
```

Village 2 opens alone for 1. Village 3 joins it and both are checked, 4. Village 1 joins them and all 8 sacks are checked. The total is 13.

## Understand The Problem

- `weight[i]` is checked every time village `i` is in the group of a newly opened village.
- A group is made of open villages only. A closed village breaks the path.
- Without roads the answer is just the sum of the weights.

> **Note:** There are at most 17 villages, so every set of open villages can be stored.

## Coming Up With The Solution

### Example 1: a heavy village between two light ones

Take a line with weights 1, 100, 1. Open the middle one first: 100, then 101, then 102, total 303. Open both ends first: 1, then 1, then 102, total 104.

**Why this example?** The heavy village should wait, because everything opened after it in its group pays for it again.

### Brute force

Try every order and walk the roads after each opening. With 17 villages there are about 3.6 · 10^14 orders.

### Optimal

Think of the last step for a set of open villages. If village `v` is last, the cost of that step is the total weight of the connected group of `v` inside the set. It does not depend on the earlier order. So `best[mask]` is the smallest `best[mask - v] + group(v)` over all `v` in the set. Find the groups of a set once, with bit operations: start from one village and add open neighbours until nothing new appears. Every village of that group gets the same group weight.

## Writing The Solution

Read the input, call `cheapestOpening`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:reopen-snowed-villages-jeep-ro-run]]

The time complexity is O(n · 2^n) and the extra space is O(2^n).

Common mistake: opening light villages first, or the cheapest next one. Where a village sits on the roads matters as much as its weight.

**If a step's cost depends only on the set, decide which item comes last.**
