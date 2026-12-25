## Problem

**For every purchase day, find the total refund when the window restarts after each refund.**

```text
Input         Output
4 3           30 10 20 0
90 70 80 60
```

Day 1 pays 90. Day 2 has 70, within 3 days, so 20 comes back and the window starts again at day 2. Day 4 has 60, within 3 days of day 2, so 10 more comes back.

## Understand The Problem

- `price[i]` is the price on day `i`.
- The window of `k` days is counted from the latest refund day, or from the purchase day before any refund.
- Only a strictly lower price refunds.

> **Note:** The buyer ends at some final price, and the refund is the first price minus that final price.

## Coming Up With The Solution

### Example 1: a chain that goes past the first window

Take `k = 2` and prices 8 9 6 7 5. Day 1 sees 6 two days later, so it gets 2 and restarts at day 3. Day 5 is two days after day 3, so it gets 1 more. The total is 3, although day 5 is four days after the purchase.

**Why this example?** The restart rule changes the answer here: counting only from the purchase day gives 2.

### Brute force

Walk forward from every purchase day and restart the window at each refund. That is about n times k steps, 10^10 at the limits, far too slow.

### Optimal

The first refund comes on the next strictly lower day. From there the buyer behaves exactly like a buyer of that day. So go from the last day to the first, keep a stack that gives the next strictly lower day, and if it is at most `k` away, take its final price.

## Writing The Solution

Read the input, call `refunds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:price-promise-refund-chain-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the window tied to the purchase day, or removing only strictly higher prices from the stack, so an equal price restarts the window.

**When a later step behaves like a fresh start, reuse the answer of that start.**
