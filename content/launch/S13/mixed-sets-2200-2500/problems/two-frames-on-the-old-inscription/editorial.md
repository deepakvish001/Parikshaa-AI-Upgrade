## Problem

**Count pairs of equal parts of `s` that share no letter.**

```text
Input       Output
tananasin   8
```

The common starts of all pairs add up to 9. Only the pair at places 2 and 4 has a common start of 3 with a distance of 2, so one way is too much, and 8 are left.

## Understand The Problem

- Two frames right next to each other are allowed.
- The same text at other places is another way.
- The answer can pass 32 bits: 80000 equal letters give more than 10^13 ways.

> **Note:** Write `lcp(i, j)` for the length of the common start of the texts from `i` and from `j`.

## Coming Up With The Solution

### Example 1: four equal letters

Take `zzzz`. Distance 1 has three pairs with common starts 3, 2, 1, but only 1 is allowed each time. Distance 2 has 2 and 1, both allowed. Distance 3 has 1. The sum is 3 + 3 + 1 = 7.

**Why this example?** Nearly every pair overlaps, so the correction matters.

### Brute force

Compare every two places letter by letter. Even the clever version by distance needs more than 3 billion steps.

### Optimal

The pair `i < j` gives `min(lcp(i, j), j - i)` ways. First add up all `lcp` values with a suffix array and a stack. Then remove the surplus. For a distance `d`, look at runs of places `x` with `s[x] = s[x + d]`. A run of length `r > d` has a surplus of 1 + 2 + ... + (r - d). It is longer than `d`, so it contains a multiple of `d`. Visit only the multiples of `d`, and measure the run to the right and to the left with O(1) queries on the suffix arrays of `s` and of reversed `s`. All distances need n/1 + n/2 + ... = O(n log n) visits.

## Writing The Solution

Read the input, call `framePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-frames-on-the-old-inscript-run]]

The time complexity is O(n log^2 n) and the extra space is O(n log n).

Common mistake: taking one run away again at its next multiple of `d`. Jump behind the run instead.

**Count everything first, then remove the surplus, which lives only in long runs.**
