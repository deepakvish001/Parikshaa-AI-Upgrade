## Problem

**Give every pair of keepers a signal direction so that exactly `k` keepers reach everyone within two hops.**

```text
Input   Output
1       YES
5 3     01011
        00111
        10011
        00001
        00000
```

Keepers 1, 2, 3 signal in a ring, so each reaches the other two. All three signal 4 and 5, so they are chiefs. Keepers 4 and 5 receive from the ring and cannot send back.

## Understand The Problem

- Every pair gets exactly one direction.
- A chief may use at most one keeper in between.
- `k` counts all chiefs, not at least or at most.

> **Note:** A plan always has at least one chief, namely a keeper who signals the most others.

## Coming Up With The Solution

### Example 1: five chiefs

Start from the ring of three, `1 → 2 → 3 → 1`, and add keepers 4 and 5. Let 4 signal 5, let 1, 2, 3 signal 4, and let 5 signal 1, 2, 3. Keeper 4 reaches 5 and then the ring. Keeper 5 reaches the ring directly and 4 through any of them. An old keeper reaches 5 through 4.

**Why this example?** It shows that adding two keepers keeps everyone a chief.

### Brute force

Try all `2^(n(n−1)/2)` plans and count chiefs. This dies at about eight keepers.

### Optimal

First reduce the problem: take a core where everyone is a chief and let the core signal all others. Core keepers reach the others in one step, and nobody outside can reach the core, so the chiefs are exactly the core. Now build the core. Adding `a` and `b` with `old → a → b → old` keeps the property, so size 1 gives every odd size. A six-keeper plan found by hand or by a small search gives every even size from 6. A core of two is impossible, and so is a core of four. For `k = 4` with `n ≥ 5`, use a five-keeper plan with exactly four chiefs as the core. For `n = 4` it does not exist.

## Writing The Solution

Read the input, call `chiefKeepers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-k-chief-keepers-lamp-s-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: forgetting that four is special, or saying `NO` for four even when a fifth keeper can help.

**Solve the all-chiefs case, then hide everyone else below it.**
