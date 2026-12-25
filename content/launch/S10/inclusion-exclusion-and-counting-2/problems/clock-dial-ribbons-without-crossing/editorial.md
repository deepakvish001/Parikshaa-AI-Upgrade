## Problem

**Count the ways to finish a set of ribbons so that none cross.**

```text
Input   Output
12 2    2
1 6
11 8
```

The two tied ribbons make three regions with 4, 2 and 2 free pegs. They give 2, 1 and 1 ways, so the product is 2.

## Understand The Problem

- A new ribbon can never cross a tied one, so it stays inside one region.
- Regions do not affect each other.
- Two tied ribbons that cross make the answer 0.

> **Note:** With no tied ribbon the answer for 2h pegs is the Catalan number C(2h, h) / (h + 1).

## Coming Up With The Solution

### Example 1: one region around one ribbon

Take 8 pegs with a ribbon from 1 to 4. Pegs 2 and 3 form one region with 1 way. Pegs 5 to 8 form another with 2 ways. The answer is 2.

**Why this example?** It shows that a ribbon between two regions is not allowed, so the counts multiply.

### Brute force

Build every matching and check for crossings. The number of matchings grows far too fast to do this past a few dozen pegs.

### Optimal

Read the pegs from 1 to n. Keep a stack of tied ribbons that are open, and next to it the number of free pegs seen directly inside each. When a ribbon closes, it must be the top of the stack, else two ribbons cross. The closed region has f free pegs: if f is odd the answer is 0, else multiply by Catalan(f / 2). The pegs outside all ribbons form the last region. Precompute factorials once. Everything is linear.

## Writing The Solution

Read the input, call `countTyings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:clock-dial-ribbons-without-cro-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking one Catalan number for all free pegs together.

**Fixed chords turn one hard count into a product of easy ones.**
