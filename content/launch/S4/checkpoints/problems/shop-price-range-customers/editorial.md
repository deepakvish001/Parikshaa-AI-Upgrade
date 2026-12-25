## Problem

**For each customer, count the toys with a price from `low` to `high`.**

```text
Input            Output
5 4              3
40 10 30 10 50   0
10 30            3
11 29            1
30 100
50 50
```

After sorting, the prices are 10, 10, 30, 40, 50. The range 10 to 30 covers the first three of them.

## Understand The Problem

- Both ends of a range are included.
- The list stays the same for all customers.
- A range with no toy gives 0.

> **Note:** Sorting changes only the order, not how many prices lie in a range.

## Coming Up With The Solution

### Example 1: equal prices at an end

Take prices 8, 3, 8, 5 and the range 4 to 8. Sorted they are 3, 5, 8, 8. The first price at least 4 is at index 1. The first price above 8 is past the end, at index 4. The count is 4 - 1 = 3.

**Why this example?** Two toys cost exactly `high`, so the choice of the second search shows.

### Brute force

For every customer walk over all `n` toys. That is `n · q`, up to 1.6 billion checks.

### Optimal

Sort the prices once. The toys of a range now form one block. The block starts at the first price `≥ low` and stops just before the first price `> high`. Binary search finds both positions, and their difference is the answer. A range with no toy gives two equal positions, so the answer is 0 without extra code.

## Writing The Solution

Read the input, call `countInRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-price-range-customers-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: using the same kind of search for both ends, which drops the toys that cost exactly `high`.

**Sort once, then each range count is two binary searches.**
