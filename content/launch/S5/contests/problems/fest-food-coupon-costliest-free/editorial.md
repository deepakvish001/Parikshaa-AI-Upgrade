## Problem

**Count the non-empty sets of dishes whose total, minus the highest price in the set, is at most `B`.**

```text
Input           Output
5 30            20
40 10 25 30 5
```

The five dishes give 31 orders. The free dish is always the dearest one in the order, so 40 + 30 costs only 30 and can be paid, while 40 + 30 + 5 cannot.

## Understand The Problem

- `B` is the money you have, and the free dish does not use it.
- Equal prices still mean different dishes.
- The answer can be `2^36 - 1`, which needs 64 bits.

> **Note:** The free dish depends on the whole order, so two halves cannot be matched blindly.

## Coming Up With The Solution

### Example 1: four dishes

Sort them as 2, 3, 6, 8 with `B = 5`. The cheap half is 2 and 3, the dear half 6 and 8. The set of 6 and 8 pays 6, too much already. The set of 8 alone pays 0, and the cheap sums 0, 2, 3, 5 all fit, so it gives 4 orders.

**Why this example?** It shows that once a dear dish is chosen, the free one is known and the cheap dishes are all paid in full.

### Brute force

Try every set and check it. With 36 dishes that is about 69 billion sets.

### Optimal

Sort the prices and cut them into a cheap half and a dear half. Orders using only cheap dishes are counted while their sums are built. In every other order the free dish is the dearest of the dear part, so that part costs its total minus its own largest, a number that does not depend on the cheap dishes. Sort all cheap sums once, and for each dear set count by binary search how many are at most `B` minus that cost.

## Writing The Solution

Read the input, call `countOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-food-coupon-costliest-fre-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: splitting without sorting. Then the free dish can come from either side and the matching subtracts the wrong price.

**Sort first when a rule talks about the largest chosen item, so that you know which half holds it.**
