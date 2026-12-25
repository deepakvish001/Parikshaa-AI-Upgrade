## Problem

**Find the smallest list of order numbers in which every order is finished in time.**

```text
Input   Output
5       2 1 3 5 4
2 9
1 2
3 6
1 9
2 8
```

Order 2 must be finished at minute 2, so order 1 with its 2 minutes cannot go first. After orders 2, 1 and 3 it is minute 6, and order 5 needs the minutes up to 8. So order 4 goes last.

## Understand The Problem

- `d_i` limits the end of an order, not its start.
- All orders are ready at minute 0, so the table never waits.
- The list is compared by numbers, first place first.

> **Note:** The packing times are only 1, 2 and 3. This small set is used in the solution.

## Coming Up With The Solution

### Example 1: slack before deadlines

Order 1 takes 2 minutes with deadline 20, order 2 takes 1 with deadline 9, order 3 takes 3 with deadline 5, order 4 takes 2 with deadline 6. In deadline order the ends are 3, 5, 6 and 8, so the slacks are 2, 1, 3 and 12. Order 1 needs slack 2 before all earlier deadlines, but order 4 has only 1. Order 2 needs 1, so it goes first.

**Why this example?** The most urgent order has enough slack here. The second one says no.

### Brute force

Trying all lists is hopeless. Working out every slack again at each step takes `n^2` steps, 2.5 billion.

### Optimal

If any list works, the deadline order works. So order `i` may go next exactly when every earlier deadline of a waiting order has slack at least `p_i`. Taking it costs slack only there. For each of the three times, the first deadline with too little slack is a border, and every order up to it is allowed. A tree with sums, smallest prefix sums and smallest numbers finds this in `O(log n)`.

## Writing The Solution

Read the input, call `servingList`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saffron-orders-smallest-servin-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Checking only the most urgent order.

**To build the smallest list, know exactly which next steps are safe.**
