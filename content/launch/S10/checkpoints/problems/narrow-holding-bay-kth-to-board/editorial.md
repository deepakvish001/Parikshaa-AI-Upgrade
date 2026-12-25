## Problem

**Count the ways passenger x comes out of a dead-end bay as number k.**

```text
Input   Output
3 2 2   2
```

For three passengers there are five orders. Passenger 2 is second when nobody moves out before him and 3 leaves first, or when 1 leaves first.

## Understand The Problem

- The bay works as last in, first out.
- Each sequence of moves gives its own order.
- Passenger x is fixed, and so is his place k.

> **Note:** Write a move in as `+` and a move out as `-`. The string never has more `-` than `+`.

## Coming Up With The Solution

### Example 1: a small case with all parts

Take 4 passengers, x = 2 and k = 3. If nobody left before 2 walked in, two people must go in and out while he waits: 2 ways, and 1 boards after him. If 1 left before 2 walked in, only passenger 3 goes in and out, and 4 comes after: 1 way.

**Why this example?** It shows that the three parts are independent once d is fixed.

### Brute force

Try both moves at each step and collect every order. The number of orders grows like `4^n`, so it works only for tiny `n`.

### Optimal

Let `d` people be out when `x` walks in. The first part has `x - 1` ins and `d` outs and never goes below zero, a ballot number. While `x` waits, `m = k - 1 - d` people go in and out on top of him, a Catalan number. Afterwards the bay holds `h = x - 1 - d` people and `u = n - x - m` are still outside, again a ballot number. Multiply and add over all `d` using factorials and inverses.

## Writing The Solution

Read the input, call `boardingOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:narrow-holding-bay-kth-to-boar-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting the last part as a fresh Catalan number and forgetting the `h` people waiting.

**Cut a stack story at the moment one element goes in and the moment it comes out.**
