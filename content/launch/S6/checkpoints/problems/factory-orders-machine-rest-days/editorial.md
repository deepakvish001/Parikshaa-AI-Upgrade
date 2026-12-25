## Problem

**Choose orders for one machine that rests on every p-th day, so that the total pay is as large as possible.**

```text
Input   Output
4 3     90
1 20
2 30
3 50
4 10
```

With p = 3, days 1, 2 and 4 are working days. The orders of 30, 50 and 10 fit, for 90 rupees.

## Understand The Problem

- An order needs one working day up to and including `d`.
- Days that are multiples of `p` give nothing.
- Skipping an order costs nothing.

> **Note:** Up to day `d` there are `d - d // p` working days, so no more orders than that can have last day `d` or earlier.

## Coming Up With The Solution

### Example 1: a late order that pays more

Take p = 5 and orders (1, 4), (2, 6), (2, 9). Take 4, then 6. The third order makes three orders for two days, so drop the smallest, 4. The answer is 15.

**Why this example?** It shows that an earlier choice can be taken back when a better order comes.

### Brute force

Try every set of orders and check its days. With 50000 orders the number of sets is beyond imagination.

### Optimal

A set of orders can be done exactly when, for every day `d`, the orders with last day at most `d` are no more than the working days up to `d`. Go through orders by last day. Push the pay into a min-heap. If the heap is now larger than `d - d // p`, pop the smallest pay. The new order may throw out an old one or itself. The sum of the heap is the answer.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:factory-orders-machine-rest-da-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `d` as the number of working days and forgetting the rest days.

**With deadlines, take everything, and give up the cheapest one when there is no room.**
