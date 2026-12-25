## Problem

**Find the first minute at which two periodic visits are at most `d` apart.**

```text
Input        Output
1            16
2 7 5 10 1
```

Meena's visit at 16 and Raju's visit at 15 differ by 1. Every earlier pair differs by at least 3.

## Understand The Problem

- A visit of Meena is `s + i·a` and of Raju is `t + j·b`, with `i, j ≥ 0`.
- The handover minute is the larger of the two.
- The answer can be near `10^18`.

> **Note:** The wait limit is at most 200, much smaller than the periods.

## Coming Up With The Solution

### Example 1: two cycles that drift

Take `s = 0, a = 9, t = 4, b = 6, d = 1`. The common factor is 3, so the difference must be congruent to `-4` modulo 3: only `-1` qualifies. Solving `9i = 6j + 3` gives `i = 1, j = 1`: visits 9 and 10, handover at 10.

**Why this example?** The common factor removes most differences at once.

### Brute force

Jump from visit to visit, always moving the earlier rider. With periods near a billion this can take about a billion steps for one case.

### Optimal

Fix `diff = x - y`. Then `i·a ≡ t + diff - s (mod b)`. With `g = gcd(a, b)` this has a solution only if `g` divides the right side, so step `diff` by `g`. Dividing by `g`, `i` is fixed modulo `b/g` using the inverse of `a/g` from extended Euclid. Raise it until `i ≥ 0` and `j ≥ 0`, which means `i·a ≥ t + diff - s`. The later visit is `max(x, x - diff)`; keep the smallest over all differences.

## Writing The Solution

Read the input, call `firstHandover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-riders-first-parcel-handov-run]]

The time complexity is O(q · (d + log a)) and the extra space is O(1).

Common mistake: allowing `j` to be negative, or stopping at the first difference that has a solution.

**A small tolerance turns one meeting problem into a few exact congruences.**
