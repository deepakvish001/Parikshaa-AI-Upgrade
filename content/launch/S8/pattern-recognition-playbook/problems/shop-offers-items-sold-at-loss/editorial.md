## Problem

**Count the items whose total discount is more than their margin, and name the first one.**

```text
Input         Output
4 2           1 2
50 60 50 10
1 2 30
2 3 50
```

The first offer cuts items 1 and 2 by 30. The second cuts items 2 and 3 by 50. So the cuts are 30, 80, 50, 0 and only item 2 is above its margin.

## Understand The Problem

- An offer touches every item from `l` to `r`, both ends included.
- Cuts from different offers add up on the same item.
- A cut equal to the margin is still fine.

> **Note:** All offers are known before we look at any item. So we never need the cut of an item in the middle of the updates.

## Coming Up With The Solution

### Example 1: three items and two overlapping offers

Take margins 20, 20, 20 with offers `1 3 15` and `3 3 15`. Write +15 at position 1 and -15 at position 4. Then +15 at position 3 and -15 at position 4. The running total is 15, 15, 30. Only item 3 passes 20, so the answer is `1 3`.

**Why this example?** The overlap is on one item only, so you can see that two offers together make a loss although each alone does not.

### Brute force

For every offer, walk over its items and add `d`. With 30000 offers that each cover nearly 30000 items this is about 900 million additions.

### Optimal

The total cut changes only where an offer starts or ends. Add `d` to `change[l]` and subtract `d` from `change[r + 1]`. Walking left to right, `cut += change[item]` is exactly the cut of this item. Compare it with the margin, count it, and remember the first one. Thirty thousand offers of a billion rupees need a 64-bit total.

## Writing The Solution

Read the input, call `lossItems`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-offers-items-sold-at-loss-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: holding the running cut in a 32-bit `int`. It wraps around to a negative number and a real loss is missed.

**When many ranges are added before anything is read, mark only the ends.**
