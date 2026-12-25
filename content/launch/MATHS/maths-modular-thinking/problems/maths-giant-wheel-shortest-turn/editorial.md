## Problem

**For each request, print the shortest signed turn that brings the wanted seat to the gate.**

```text
Input          Output
8 5            3 4 2 -3 0
3 -1 9 -10 6
```

The wanted seats are 3, 7, 1, 6 and 6. Going from 3 to 7 takes 4 steps both ways, so the tie goes forward. Going from 1 to 6 takes 5 steps forward but 3 backward, so it prints `-3`.

## Understand The Problem

- `v` names a seat by counting from seat `0`, not from the seat at the gate.
- `v` can be negative and as large as `10^18` in size.
- The wheel remembers where it stopped.

> **Note:** The remainder of `v` divided by `n` is what is left after taking away full rounds. We always want it from 0 to `n - 1`. In C, C++, Java and JavaScript `-7 % 5` is `-2`, not `3`, so add `n` and take the remainder again.

## Coming Up With The Solution

### Example 1: one negative request on a small wheel

Take 6 seats and the request `-8`. Counting 8 backward is one full round and 2 more, so the seat is 4. From seat 0 that is 4 steps forward or 2 steps backward. Print `-2`.

**Why this example?** The request is negative and longer than a round, so both ideas are used at once.

### Brute force

Walk one seat at a time, first to find the seat and then to find the turn. With `v` near `10^18` it cannot finish, while the remainder does the same job in one step.

### Optimal

Full rounds change nothing, so the seat is `v` mod `n`, taken in 0 to `n - 1`. Let `d = (seat - current) mod n`, again in that range. These are the forward steps. A full round is `n` steps, so going backward takes `n - d` steps. If `d > n - d`, answer `d - n`, else answer `d`. On a tie `d` stays, which is forward.

## Writing The Solution

Read the input, call `wheelTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-giant-wheel-shortest-tur-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: trusting `%` with negative numbers, or turning `10^18` into a floating number.

**On a circle, take the remainder in 0 to n - 1, then decide which side is shorter.**
