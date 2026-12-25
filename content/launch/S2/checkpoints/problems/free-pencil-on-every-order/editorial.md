## Problem

**Add up the pencils that are paid for over all orders.**

```text
Input     Output
4 3       17
8 4 2 7
```

With `k = 3` a group has 4 pencils. The order of 8 has two groups, so 6 are paid. The order of 4 pays for 3, the order of 2 pays for 2, and the order of 7 has one group, so it pays for 6. The sum is 17.

## Understand The Problem

- `k` is how many paid pencils come before a free one.
- Each order is counted on its own.
- The output is a count of pencils, not money.

> **Note:** The offer starts again with every new order.

## Coming Up With The Solution

### Example 1: two orders and the offer of two

Take `k = 2` and orders of 5 and 4 pencils. A group has 3 pencils. The order of 5 has one full group, so it pays for 4. The order of 4 also has one full group, so it pays for 3. The total is 7. If you join the orders, 9 pencils have three groups and pay for only 6.

**Why this example?** It shows why the orders must be handled one at a time.

### Brute force

Give out the pencils one by one, and reset a streak after each free pencil. This takes one step for every pencil, up to a thousand million steps here.

### Optimal

In one order, each full group of `k + 1` pencils gives one free pencil. So the free pencils are `x // (k + 1)`. Write a small function that returns `x - x // (k + 1)`, call it for every order and add the results. This is one quick step for every order.

## Writing The Solution

Read the input, call `totalPaid`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:free-pencil-on-every-order-run]]

The time complexity is O(q) and the extra space is O(1) besides the input.

Common mistake: dividing by `k` in place of `k + 1`. The free pencil is also part of the group.

**A free item after `k` paid ones makes groups of `k + 1`.**
