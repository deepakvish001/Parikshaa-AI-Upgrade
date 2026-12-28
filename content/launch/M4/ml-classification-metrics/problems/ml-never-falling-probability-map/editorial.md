## Problem

**Turn raw points into chances that never fall and fit the old transfers with the smallest squared miss.**

```text
Input            Output
1                0.100000 3
5 4              0.000000 0.500000 0.500000 1.000000
10 20 30 40 50
0 1 0 1 1
1 1 1 1 1
5 25 30 99
```

The shares 1 at 20 points and 0 at 30 points are out of order, so both become 0.5. The other shares are already in order and stay.

## Understand The Problem

- Rows with equal points are one group from the start.
- A row with weight 3 counts like three rows.
- A query between two points values takes the lower one's chance.

> **Note:** The table changes the numbers but keeps the order, apart from making some neighbours equal. So a model that ranks well can be mended this way without training it again.

## Coming Up With The Solution

### Example 1: a join that causes another

Four groups of weight 1 have shares 0.2, 0.6, 0.5, 0.1. The first two rise. 0.5 is below 0.6: they join at 0.55. Then 0.1 is below 0.55: the three join at 0.4. That is above 0.2, so stop. The table is 0.2, 0.4, 0.4, 0.4.

**Why this example?** The second join uses all three shares, so the block must remember its weight.

### Brute force

Try every start and every end of a run around each group. That is cubic, and 40,000 groups are hopeless.

### Optimal

Two neighbours out of order must share one chance in the best table; if they differed, moving them closer would lower the score. So keep a stack of blocks with fraud weight and total weight, and merge while the top two do not rise. Every group enters once and leaves at most once, so the sweep is linear after sorting. Compare shares by multiplying whole numbers, so equal shares are seen as equal. A binary search answers the queries.

## Writing The Solution

Read the input, call `never_falling_map`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m log n) and the extra space is O(n + m).

Common mistake: Looking back only once after a join. The joined block is lower than before and may now fall below an earlier one.

**Where the order breaks, neighbours share one answer, and you keep looking back until it holds.**
