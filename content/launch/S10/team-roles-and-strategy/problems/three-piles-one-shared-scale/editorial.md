## Problem

**Order the lots of three piles, keeping each pile's order, so that the sum of fee times finishing minute is smallest.**

```text
Input   Output
2 1 0   25
2 1
1 5
1 2
```

The costly slip in pile 1 is under a cheap one. The two together earn 6 per 3 minutes, so they tie with the single slip of pile 2.

## Understand The Problem

- The fee of a lot depends on the minute its weighing ends.
- The order inside a pile is fixed; between piles it is free.
- Without piles the best order is by fee per minute, highest first.

> **Note:** Comparing only the top slips fails when a costly slip hides below a cheap one.

## Coming Up With The Solution

### Example 1: one hidden slip

Pile 1 has (4, 1) over (1, 9), pile 2 has (2, 4). The top ratios are 0.25 and 2, but the pair in pile 1 is 10 per 5 minutes, ratio 2. It ties with pile 2. Taking pile 2 first gives 4·2 + 1·6 + 9·7 = 77.

**Why this example?** It shows that a block can be worth more than its first slip.

### Brute force

A DP over how many slips each pile has given uses n1 · n2 · n3 states, about 4 · 10^12 at the limits.

### Optimal

If a slip has a higher ratio than the block above it, the best plan weighs them back to back, so treat them as one lot with added minutes and added rates. A stack per pile does all such merges, each slip pushed and popped once. After this the ratios never rise down a pile, so sorting all blocks by ratio, highest first, keeps every pile order. Compare ratios by cross multiplication and add each block's fee as `rate · start + inside`.

## Writing The Solution

Read the input, call `leastFees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-piles-one-shared-scale-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: merging only once. After a merge the new block may beat the one above it too.

**A forced order turns into free blocks once you glue together what must go together.**
