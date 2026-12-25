## Problem

**What order is left after a long series of stable sorts by single columns?**

```text
Input         Output
3 2           3 2 1
1 lake 2 30
2 roof 5 20
3 lake 5 10
minutes up
cast down
```

In sample 1 the sort by minutes gives 3, 2, 1. The sort by cast downwards puts the two scenes with cast 5 first and keeps 3 before 2, because that is how they stood before the tap.

## Understand The Problem

- A stable sort never swaps two items that are equal in its key.
- The newest click is the most important rule, the one before it breaks its ties.
- Downwards does not mean that equal items are turned around.

> **Note:** there are only three columns, whatever the number of clicks.

## Coming Up With The Solution

### Example 1: an old click that no longer counts

Click `cast up`, then `minutes up`, then `cast down`. Two scenes that differ in cast are ordered by the last click. Two scenes equal in cast are ordered by minutes. If they are equal there too, the first `cast up` compares equal values again, so it decides nothing and the start order stays.

**Why this example?** it proves that only the newest click of a column can ever matter.

### Brute force

Sort the board once for every click. It is correct, but twenty thousand sorts of twenty thousand scenes are far too slow for the limit.

### Optimal

Walk through the clicks from the newest to the oldest and keep a click only if its column was not seen yet. At most three remain. Run them from the oldest to the newest with `list.sort` and `reverse` for down.

## Writing The Solution

Read the input, call `click_sort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + q) and the extra space is O(n + q).

Common mistake: sorting upwards and then calling `reverse()` for down; equal scenes swap places.

**Stable sorts stack up, and a later sort on a column erases the earlier one.**
