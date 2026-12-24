## Problem

**Carry out the supervisor's single round and report the swaps and the final prices.**

```text
Input           Output
7               3
9 7 8 6 5 1 2   1 5 9 6 7 8 2
```

At spot 3 the 1 comes up. At spot 2 the 5 comes up. At spot 1 the cheapest under it is now 1, so it comes up too. That is three swaps.

## Understand The Problem

- `price` is stored by spot, and spots `2i` and `2i + 1` are under spot `i`.
- Each visited spot causes at most one swap.
- Only spots `1` to `n / 2` have a spot under them.

> **Note:** Because the round goes from the bottom to the top, the cheapest price always reaches spot 1. The other spots need not be in order.

## Coming Up With The Solution

### Example 1: a round that leaves one pair out of order

Take prices 7, 1, 4, 2, 3. Spot 2 has 1, cheaper than 2 and 3 under it: no swap. Spot 1 has 7, and the cheapest under it is 1: swap. The line is 1, 7, 4, 2, 3, and 7 stays above 2.

**Why this example?** It shows the difference from building a full heap, where 7 would move further down.

### Brute force

Do exactly what the story says with a dictionary of spots: sort the spots from large to small, list the children and swap with the cheapest.

### Optimal

Loop `i` from `n / 2` down to 1. Choose child `2i`, or `2i + 1` if it is strictly cheaper. Swap when the child is strictly cheaper than spot `i`, and count it. That is one pass over half of the spots.

## Writing The Solution

Read the input, call `oneRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mandi-price-one-swap-each-run]]

The time complexity is O(n) and the extra space is O(1) beyond the list.

Common mistake: following the moved seller down, which is the habit from heap building. Another is going from spot 1 upwards.

**A bottom-up pass is only a heap build if every value can sink as far as it needs.**
