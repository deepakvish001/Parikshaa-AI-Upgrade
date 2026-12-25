## Problem

**For each day, find how long until the price first falls by at least `c`.**

```text
Input             Output
5 20              1 0 1 0 0
100 80 95 75 90
```

Day 1 paid 100 and day 2 costs 80, a fall of exactly 20. Day 2 paid 80 and would need 60, which never comes. Day 3 paid 95 and day 4 costs 75.

## Understand The Problem

- The later price must be `price[i] - c` or less.
- Only the first such day counts.
- The answer is a number of days, not a price.

> **Note:** With `c = 0` this is the next price that is not higher. A fall of a fixed size changes which buyer is settled first.

## Coming Up With The Solution

### Example 1: a cheap day between two buyers

Take prices 60, 30, 40, 35 and `c = 10`. Day 1 joins. Day 2 at 30 pays day 1, then joins. Day 3 at 40 pays nobody and joins. Day 4 at 35 needs a paid price of 45 or more, and nobody waiting paid that much. The answer is 1 0 0 0.

**Why this example?** It shows that the buyers who are settled are always the ones who paid the most, not the ones who came last.

### Brute force

From each day, look ahead until the price is low enough. With rising prices nothing is ever found, so there are about 5 billion checks.

### Optimal

A price `p` settles exactly the waiting buyers who paid at least `p + c`. These are the largest paid prices. So keep the waiting buyers in a max-heap. For each day, pop the top while it paid at least `p + c`, and write the wait. Then push today. Every day is pushed once and popped at most once.

## Writing The Solution

Read the input, call `refundWait`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:price-drop-refund-wait-days-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using a plain stack as in the next smaller price problem. With `c > 0` a later cheap buyer can hide an earlier costly one.

**If the next price settles the biggest waiting values first, the pending list is a heap.**
