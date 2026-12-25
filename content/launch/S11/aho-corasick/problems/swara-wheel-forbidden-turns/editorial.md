## Problem

**Count the wheels of n swaras, up to turning, that never sing a forbidden phrase.**

```text
Input   Output
6 6     5
R
G
M
P
D
NN
```

With only `S` and `N` and no `NN`, six places give five different wheels, listed by how many `N` they have: one with none, one with one, two with two and one with three.

## Understand The Problem

- The wheel is sung for ever, so phrases cross the joint and may wrap many times.
- Turned copies are one wheel.
- n can be a billion, so nothing can walk along the wheel.

> **Note:** A good string of length d is exactly a closed walk of d steps among the safe automaton states.

## Coming Up With The Solution

### Example 1: two places

Take `n = 2` with only `S` and `N` and no `NN`. The good strings are `SS`, `SN` and `NS`. A turn by 0 keeps all 3 unchanged. A turn by 1 keeps only `SS`. The average is (3 + 1) / 2 = 2 wheels.

**Why this example?** `SN` and `NS` are one wheel, while `SS` is alone, so plain division of 3 by 2 would fail.

### Brute force

Write out all 7^n strings, test each when repeated, and keep one rotation of each. It works only for tiny n.

### Optimal

Build the automaton and keep the safe states, at most 16. Let A count the swaras that lead from one safe state to another. Repeating a string for ever settles into one state, so a good string of length d is one closed walk, and their number is the trace of A^d. By Burnside's lemma the number of wheels is the average over all n turns of the strings each turn keeps. A turn by r keeps the strings of period gcd(r, n), and phi(n/d) turns have gcd d. So sum phi(n/d) · trace(A^d) over the divisors of n and multiply by the inverse of n. Each power is built from a smaller divisor's power.

## Writing The Solution

Read the input, call `countWheels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:swara-wheel-forbidden-turns-run]]

The time complexity is O(√n + D · S³ · log n), D divisors of n and S ≤ 16 states and the extra space is O(D · S²).

Common mistake: counting strings that are clean in one turn only. A phrase over the joint slips through.

**Repeating for ever means closed walks, and turning means Burnside.**
