## Problem

**Count the queue orders in which the change box always stays between 0 and m notes.**

```text
Input     Output
3 2 0 2   4
```

With 3 ten-note and 2 twenty-note customers there are 10 orders, but only 4 keep the box between 0 and 2.

## Understand The Problem

- A ₹10 customer adds one note and a ₹20 customer removes one.
- Only the kinds of customers matter, not who they are.
- The count can be huge, so it is taken modulo 1000000007.

> **Note:** State: i ₹10 and j ₹20 customers served. Transition: the last one was of either kind. Base case: nobody served is one order.

## Coming Up With The Solution

### Example 1: two of each kind

Take a = 2, b = 2, c = 0 and m = 1. The box allows only one ₹10 and then one ₹20, twice. So there is exactly 1 order, TWTW. In the table every cell where the box would hold 2 notes or minus 1 note is zero.

**Why this example?** It shows both limits at work: the empty box blocks a ₹20 customer and the full box blocks a ₹10 customer.

### Brute force

Build the queue one customer at a time and try both kinds. There are about 2 to the power 3000 orders, which no computer can list.

### Optimal

After i ₹10 and j ₹20 customers the box holds c + i − j notes, whatever their order was. So the state is only (i, j). The ways to reach it are the ways to reach (i−1, j) plus the ways to reach (i, j−1), and zero if the box is out of range. Loop i on the outside and keep one row over j: before writing, row[j] still holds the value for i−1.

## Writing The Solution

Read the input, call `queueWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:juice-stall-change-box-orders-run]]

The time complexity is O(a · b) and the extra space is O(b).

Common mistake: forgetting the upper limit, or not reducing modulo 1000000007 after each addition.

**When a count of choices fixes everything else, it is the whole state.**
