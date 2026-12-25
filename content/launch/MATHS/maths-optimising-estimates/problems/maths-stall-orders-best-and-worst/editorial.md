## Problem

**Give each order its own stall and find the largest and the smallest total.**

```text
Input      Output
4 4        33 -4
3 -2 5 1
2 4 -1 3
```

For the largest total the small order meets the small earning. For the smallest total the order of the stalls is turned round.

## Understand The Problem

- `a[i]` is rupees per crate, and it may be negative.
- `b[j]` is crates, and a negative value takes crates back.
- A stall without an order adds 0.

> **Note:** With more stalls than orders you must also choose which stalls to use.

## Coming Up With The Solution

### Example 1: more stalls than orders

Stalls earn -5, -1, 2, 8 and the orders are -3 and 4. For the largest total, -3 goes to -5 and 4 goes to 8, giving 15 + 32 = 47. For the smallest, -3 goes to 8 and 4 goes to -5, giving -24 - 20 = -44.

**Why this example?** The two answers use the two ends of the sorted stalls in opposite ways.

### Brute force

Try every way to choose a different stall for each order. It grows like a factorial and stops working after about ten stalls.

### Optimal

Take two orders `u < v` on stalls earning `p > q`, `u` on `p`. Swapping changes the total by `(v - u)(p - q)`, which is positive. So in the best plan bigger orders sit on bigger earnings: this is the rearrangement inequality. Also, a negative order is never happier with a stall that is larger than a free one, and a positive order is never happier with a smaller one. So after sorting, the `k` negative orders use the `k` smallest stalls and the rest use the largest. The smallest total is the largest total for the orders with flipped signs, with the sign flipped back.

## Writing The Solution

Read the input, call `bestAndWorst`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-stall-orders-best-and-wo-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking only the largest stalls, or multiplying in 32 bits.

**For the largest sum of products, sort both the same way and give negatives the low end.**
