## Problem

**For every village, count the bells above it (or in it) whose sound reaches it.**

```text
Input         Output
5             1 1 2 1 2
1 2 3 2
4 3 5 3
7 -1 5 -1 0
```

The distances from the top are 0, 4, 7, 12 and 7. The bell at 1 ends at distance 7, the bell at 3 at 12 and the bell at 5 at 7. So village 2 hears one bell, village 3 hears the bells of 1 and 3, village 4 hears only the bell of 3, and village 5 hears two.

## Understand The Problem

- Sound goes down only, so only the bells on the path from village 1 matter.
- `reach[v] = -1` means there is no bell.
- A distance equal to the reach counts.

> **Note:** Distances add up to 3·10^12, so they need 64 bits.

## Coming Up With The Solution

### Example 1: two branches under one village

Village 1 has a bell with reach 3 and children 2 (2 metres) and 3 (5 metres). Village 2 has a child 4 (2 metres) and a bell with reach 2. Village 4 is 4 metres from the top: the bell of 1 ends at 3, the bell of 2 ends at 4, so it hears one. Village 3 at 5 metres hears none.

**Why this example?** The bell of 2 must not be counted in village 3, which is on another branch.

### Brute force

From every village walk up to the top and test each bell. On one long valley of 30000 villages this is 450 million steps.

### Optimal

Let dist be the distance from the top. A bell at an ancestor v is heard at u exactly when dist[v] + reach[v] is at least dist[u]. So walk depth first, keep the end distances of the bells on the current path in a Fenwick tree over the sorted distances, and count those at least dist[u]. Remove a bell when you leave its village.

## Writing The Solution

Read the input, call `bellsHeard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:temple-bells-heard-down-the-va-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to remove a bell on the way back, which lets a side branch hear it.

**A depth first walk always holds exactly the current root path, so keep the answer data for that path.**
