## Problem

**Find the first strike that brings the hand within `w` marks of the top.**

```text
Input      Output
1          19 3
100 37 3
```

The record distances appear at strikes 1, 2, 3, 8 and 19, with distances 37, 26, 11, 4 and 3. The first one that is at most 3 is strike 19.

## Understand The Problem

- The hand jumps `v` marks per strike on a dial of `m` marks.
- Near means on either side of mark 0.
- Strike 0 does not count.

> **Note:** Only a strike that beats all earlier distances can be the first one inside `w`.

## Coming Up With The Solution

### Example 1: a small dial

Take 17 marks and jumps of 5. Strike 1 is on mark 5. Strike 3 is on mark 15, distance 2. Strike 7 is on mark 1, distance 1. Euclid gives the same: 17 = 3·5 + 2, then 5 = 2·2 + 1.

**Why this example?** The records land on alternate sides of the top, and the coefficient's sign tells which.

### Brute force

Move strike by strike. It can take 10^18 strikes.

### Optimal

Euclid's algorithm on `m` and `v` keeps `remainder ≡ t·v (mod m)`. It is a classic fact of continued fractions that no strike before `|t|` of the next remainder comes closer than the current remainder. So the first remainder `≤ w` belongs to the first good strike. A positive `t` means the mark equals the remainder; a negative `t` means it is `m − remainder`.

## Writing The Solution

Read the input, call `nearTop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-strike-near-the-top-run]]

The time complexity is O(log m) per case and the extra space is O(1).

Common mistake: looking only at marks just after the top.

**Euclid's remainders are the closest returns of a rotating hand.**
