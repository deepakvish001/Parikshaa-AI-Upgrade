## Problem

**Find the cheapest trip from stop 1 to stop `n` when every second ride is discounted.**

```text
Input    Output
4 4 8    7
1 2 3
2 4 20
1 3 6
3 4 9
```

The trip 1 → 3 → 4 costs 6 and then 9 - 8 = 1, so 7.

## Understand The Problem

- The offer depends on how many rides you have taken, not on which ride it is.
- A reduced fare never goes below 0.
- Repeating rides is allowed.

> **Note:** Totals can be near 10^13, so use 64 bits.

## Coming Up With The Solution

### Example 1: a stop reached in two ways

Take rides 1-2 for 1, 2-3 for 60 and `D` = 50. Going 1, 2, 3 costs 1 and then 60 - 50 = 10, so 11. Going 1, 2, 1, 2, 3 takes 1, then 1 - 50 as 0, then 1, then 10, so 12. The short way wins here, but the parity decided the price of the last ride each time.

**Why this example?** It shows that the same ride can cost 60 or 10 depending on when you take it.

### Brute force

Keep the best price for every stop and parity and apply every ride again and again until nothing improves. That can take `n` rounds of `m` rides, hundreds of millions of steps.

### Optimal

The price of the next ride depends on only one fact: whether you have taken an odd or an even number. So split every stop into two states, `(stop, even)` and `(stop, odd)`. A ride from an even state costs `f` and leads to an odd state; a ride from an odd state costs `max(0, f - D)` and leads to an even state. All prices are at least 0, so Dijkstra works on these `2n` states. The first time stop `n` leaves the queue, in either state, is the answer.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:every-second-ride-cheaper-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: storing one best price per stop, which throws away a slightly costlier arrival that gets the next ride cheaper.

**When a price depends on history, put just that part of the history into the state.**
