## Problem

**Apply one saved swap shuffle a huge number of times and report the seating.**

```text
Input   Output
4 2     2 4 3 1
2 3 1
```

The draws swap seat 4 with 2, seat 3 with itself and seat 2 with 1, giving 4 1 3 2. The same movement once more gives 2 4 3 1.

## Understand The Problem

- `d_i` is the seat that seat `i` swaps with, and it can be `i` itself.
- The swaps run from seat `n` down to seat 2.
- `rounds` may be 0, and then nobody moves.

> **Note:** The draws never change, so every round moves people between seats in exactly the same way.

## Coming Up With The Solution

### Example 1: one circle of three

Take 3 seats with draws 1, 1. Seat 3 swaps with 1 giving 3 2 1, then seat 2 swaps with 1 giving 2 3 1. So each round, seat 1 takes from seat 2, seat 2 from seat 3, and seat 3 from seat 1. After 3 rounds everyone is home.

**Why this example?** All seats lie on one circle, so it shows why only the remainder of the rounds matters.

### Brute force

Repeat all the swaps for every round. That is n times rounds steps, which can never finish for 10^18 rounds.

### Optimal

Run the swaps once on the list 1 to n. The result `come[s]` tells which seat feeds seat `s`. Following `come` from any seat returns to it, so the seats split into circles. After `rounds` steps, the seat at position k of a circle of length L receives the person who started at position `(k + rounds) % L`. Every seat is handled once.

## Writing The Solution

Read the input, call `seatingAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:contest-hall-same-draws-every-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: cutting `rounds` to a 32-bit number, or shifting the circle the wrong way.

**A fixed shuffle repeated many times is just its cycles, each turned a few steps.**
