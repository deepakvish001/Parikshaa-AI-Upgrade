## Problem

**Find the largest total after exactly `k` turns of a card.**

```text
Input       Output
4 2         16
-2 4 -7 3
```

There are two turns and two negative cards, `-7` and `-2`. Turning both gives `7` and `2`, so the total is 7 + 2 + 4 + 3 = 16.

## Understand The Problem

- One turn changes the sign of one card.
- All `k` turns must be used, even when another turn only hurts.
- The same card can take more than one turn.

> **Note:** Two turns on the same card cancel each other, so any even number of spare turns is harmless.

## Coming Up With The Solution

### Example 1: more turns than negative cards

Take the cards `-5 2 6` and `k = 4`. Turn `-5` into `5`. Three turns are left. Two of them cancel on any card. The last one must hit some card, and the card `2` loses the least. The total is 5 - 2 + 6 = 9.

**Why this example?** The spare turns are odd here, so the answer is less than the sum of the absolute values.

### Brute force

Choose every group of cards that ends up turned, and keep the groups whose size fits `k`. With 100000 cards there are far too many groups.

### Optimal

Turning a negative card `x` adds `-2x`, which is largest for the most negative card. So sort and turn negatives from the smallest while turns remain. If turns are still left and their number is odd, one card must change sign once more. That costs twice its absolute value, so choose the smallest absolute value among all cards after the turning. Use a 64-bit total.

## Writing The Solution

Read the input, call `bestTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fair-cards-exact-turns-run]]

The time complexity is O(n log n) and the extra space is O(1) besides the sorting.

Common mistake: subtracting from the first card of the sorted list at the end. That card was the most negative one, so it is often the largest after turning.

**Spare turns matter only through their parity.**
