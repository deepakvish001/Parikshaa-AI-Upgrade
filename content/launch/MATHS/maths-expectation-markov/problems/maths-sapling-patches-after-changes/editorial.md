## Problem

**Keep the expected number of patches of sprouted pits while the chances change.**

```text
Input      Output
3 2        11500 13000 7000
90 50 40
2 0
1 30
```

A patch starts at pit i when it sprouts and the pit before it does not. The chances of this are 0.9, 0.5 × 0.1 and 0.4 × 0.5, which add to 1.15. Multiplied by 10000 that is 11500.

## Understand The Problem

- Pits are independent of each other.
- A change stays for all later answers.
- Every value times 10000 is a whole number, so no rounding is needed.

> **Note:** Neighbouring pits can both be in one patch, but that does not spoil adding the chances.

## Coming Up With The Solution

### Example 1: two pits

Take chances 50 and 50. The four outcomes have 0, 1, 1 and 1 patches, so the average is 0.75. The formula gives 0.5 + 0.5 × 0.5 = 0.75.

**Why this example?** All outcomes can be written down, and the formula can be compared with them directly.

### Brute force

Listing 2^n outcomes is impossible for large n. Even adding the n terms again after each change costs about 2.5 billion steps.

### Optimal

Every patch has exactly one leftmost pit, so the number of patches is the number of leftmost pits. Let I(i) be 1 when pit i is a leftmost pit. By linearity the expectation is the sum of P(I(i) = 1), and no independence between the markers is needed. Pit i is leftmost when it sprouts and pit i − 1 does not, a chance of p[i] × (100 − p[i−1]) out of 10000, with p[0] = 0. So 10000 times the answer is simply the sum of these products. The value p[i] appears only in term i and term i + 1. For a change, subtract those two terms, store x, add them again, and print the total.

## Writing The Solution

Read the input, call `patchForecast`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-sapling-patches-after-ch-run]]

The time complexity is O(n + q) and the extra space is O(n + q).

Common mistake: Updating only term i and forgetting that pit i is the left neighbour of pit i + 1.

**Count each block at one chosen point, then add the chances.**
