## Problem

**Count pairs of orders from different lanes whose total is a multiple of `k`.**

```text
Input   Output
6 5     2
3 1
2 2
7 1
8 2
5 1
10 1
```

With boxes of 5, the remainders are 3, 2, 2, 3, 0 and 0. A 3 pairs with a 2, and a 0 with a 0. Only two of those pairs use two different lanes.

## Understand The Problem

- Only the remainder of each quantity matters.
- Two orders of the same lane never count, even with a perfect sum.
- There can be about 2.4 billion pairs, so the answer needs 64 bits.

> **Note:** A remainder of 0 needs another 0, not `k`. Writing `(k - r) % k` handles it.

## Coming Up With The Solution

### Example 1: one lane with two orders

Take `k` = 4 with orders 1 (lane 1), 3 (lane 1) and 7 (lane 2). The order 7 has remainder 3 and needs remainder 1: there is one such order, from another lane, so 1 pair. The pair of 1 and 3 is not counted.

**Why this example?** It has one good sum that the lane rule rejects and one that it accepts.

### Brute force

Test every pair for both rules. That is simple and right, but about 2.4 billion tests for 70000 orders.

### Optimal

Walk through the orders and keep two counts of what is already seen: by remainder, and by lane together with remainder. A new order needs remainder `want`. All earlier orders with it are candidates, and those from its own lane must be removed. So add the first count minus the second, then put the order into both counts. Each pair is counted once, when its second order arrives.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-lane-sweet-box-pairs-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: solving the plain version and forgetting the lane, or keeping the answer in an `int`.

**Count all partners, then subtract the forbidden ones.**
