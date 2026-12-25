## Problem

**Cancel exactly one customer so that the ride from `0` through all the others is as short as possible.**

```text
Input       Output
4           4
-2 5 1 -1
```

With 5 cancelled, the customers are at -2, -1 and 1. The right side is shorter, so the rider goes to 1, returns and goes to -2, which is 4.

## Understand The Problem

- Only the positions matter, not the order in which they are given.
- The rider may finish at any customer, so there is no ride back at the end.
- Two customers at one position are two orders; cancelling one keeps the other.

> **Note:** A side with no customer has length 0, never a negative length.

## Coming Up With The Solution

### Example 1: two far customers on the right

Take positions -9, 10, 10 and -1. Cancelling one 10 keeps the other, so the ride stays 9 + 9 + 10 = 28. Cancelling -9 leaves -1 and 10, and the ride is 1 + 1 + 10 = 12.

**Why this example?** The farthest customer is on the right, yet the best cancellation is on the left. It also shows why copies of a position matter.

### Brute force

Try each of the `n` cancellations and scan all the other customers for the two sides. That is about 10^10 steps for `10^5` customers.

### Optimal

The visited customers cover a segment from `-L` to `R`, so the ride is `L + R + min(L, R)`. Cancelling a customer who is not at an end leaves `L` and `R` unchanged. So only the leftmost or the rightmost customer is worth cancelling. Keep the two smallest and the two largest positions, clamp each side at `0`, and compare the two rides.

## Writing The Solution

Read the input, call `shortestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-cancels-one-order-road-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: cancelling the customer with the largest distance from the kitchen. That is not always the end that saves the most.

**When only the ends count, removing one item means trying only the ends.**
