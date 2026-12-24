## Problem

**Find the cheapest set of repairs that connects every village, or say that it cannot be done.**

```text
Input   Output
4 5     10
1 2 4
2 3 2
1 3 3
3 4 5
2 4 7
```

The cheapest road, cost 2, joins villages 2 and 3. Cost 3 brings in village 1. Cost 4 would only close a loop. Cost 5 brings in village 4. The total is 2 + 3 + 5 = 10.

## Understand The Problem

- Each line `u v c` is a road that may be repaired, not one that must be.
- "Every village reaches every other" means the repaired roads form one group.
- With one village the answer is `0`.

> **Note:** The total can pass 2^31, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a triangle with a tail

Take roads 1-2 cost 6, 2-3 cost 1, 1-3 cost 2 and 3-4 cost 8. Sorted: 1, 2, 6, 8. Keep 2-3, then 1-3. Skip 1-2 because 1 and 2 are now in one group. Keep 3-4. The total is 1 + 2 + 8 = 11.

**Why this example?** It has one road that looks useful but only closes a loop, and one costly road that cannot be avoided.

### Brute force

Grow a connected part from village 1, scanning every road each time to find the cheapest one that leaves it. That is O(n · m), about 1.6 billion checks at the limits.

### Optimal

Take any split of the villages into two sides. The cheapest road crossing the split can always be part of a best plan: swapping a costlier crossing road for it never hurts. So sort all roads and take each one that joins two different groups. A disjoint set with path compression answers that almost instantly. Count the groups; if more than one is left at the end, print `-1`.

## Writing The Solution

Read the input, call `minRepair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flood-roads-cheapest-reconnect-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: forgetting the check for cut-off villages, and printing the cost of a plan that does not connect everything.

**Cheapest first, and never close a loop.**
