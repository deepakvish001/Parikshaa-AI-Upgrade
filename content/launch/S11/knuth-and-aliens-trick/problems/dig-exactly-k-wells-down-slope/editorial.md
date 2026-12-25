## Problem

**Dig exactly k wells so that digging plus downhill hoses cost as little as possible.**

```text
Input    Output
4 2      13
1 2 5
3 1 9
8 3 4
10 1 7
```

Wells at fields 1 and 3 cost 9, and the two short hoses add 4.

## Understand The Problem

- Field 1 always needs its own well, because nothing is above it.
- A field uses the nearest well above it, so wells cut the list into blocks.
- Exactly `k` wells must be dug, even if a well is a waste.

> **Note:** A table over wells and fields is far too big here.

## Coming Up With The Solution

### Example 1: three fields in a row

Take fields at 1, 2 and 6 with one hose each and digging cost 3. One well costs 3 + 1 + 5 = 9. Two wells, at 1 and 6, cost 6 + 1 = 7. Three cost 9. The saving of the second well is 2, the third one loses 2.

**Why this example?** The saving only gets smaller, so the cost is convex in the number of wells.

### Brute force

Try every set of wells. The plain DP over count and last block takes k times n squared, hopeless for 50000.

### Optimal

Add a fee to every well and forget the count. For one fee, the best cost up to field j is a minimum over the start i of its block, and that expression is a line in the number of hoses up to j. Slopes fall as i grows and queries rise, so a deque holds the hull. Store for each line the first query where it wins; this uses whole numbers only and breaks ties by fewer wells. Binary search the smallest fee with at most k wells and subtract fee times k.

## Writing The Solution

Read the input, call `cheapestWells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dig-exactly-k-wells-down-slope-run]]

The time complexity is O(n log S), S is the range of the fee and the extra space is O(n).

Common mistake: Stopping the fee at zero. Forced extra wells need a negative fee.

**An exact count over a convex cost is a price you can search.**
