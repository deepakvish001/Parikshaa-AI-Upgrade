## Problem

**Count the totals of at least 1 that exactly one set of coupons adds up to.**

```text
Input   Output
3       5
2 3 5
```

With 2, 3 and 5 the totals are 2, 3, 5 twice, 7, 8 and 10. Five of them appear exactly once.

## Understand The Problem

- A set is a choice of coupons by position, so equal values give different sets.
- A clear bill has exactly one set, not zero and not two.
- The empty set pays 0 rupees, which is not counted.

> **Note:** The largest total is at most 100000, so a table over all totals is small.

## Coming Up With The Solution

### Example 1: four coupons

Take 1, 1, 3, 6. After the first 1 the totals 0 and 1 have one way. The second 1 gives total 1 two ways and total 2 one way. The coupon 3 adds 3 and 5 once, and 4 twice. The coupon 6 adds 6, 8, 9 and 11 once, and 7 and 10 twice. The clear totals are 2, 3, 5, 6, 8, 9 and 11.

**Why this example?** Equal coupons make some totals unclear early, and they stay unclear for every later total built on them.

### Brute force

List all 2^n sets and count how often each total appears. With 100 coupons this is far beyond any computer.

### Optimal

Exact counts can be huge, but we only ask whether the count is 1. So store `ways[s]` as 0, 1 or 2, where 2 means two or more. For each coupon `c`, walk `s` from high to low and set `ways[s]` to the smaller of 2 and `ways[s] + ways[s-c]`. At the end count the totals with 1.

## Writing The Solution

Read the input, call `clearBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-bills-that-name-their-run]]

The time complexity is O(n · S), S is the sum of all values and the extra space is O(S).

Common mistake: storing only reachable or not reachable, or walking upward and using one coupon twice. Full counts also overflow.

**If you only care whether a count is one, stop counting at two.**
