## Problem

**Count balanced loops of dots and dashes, up to turning, whose every circular stretch differs by at most h.**

```text
Input   Output
4 1     1
```

With h = 1 no two equal symbols may be neighbours, so only the alternating loop remains.

## Understand The Problem

- Because the loop is balanced, a stretch that wraps round is still a difference of two running sums.
- Calm means that the highest and lowest running sums differ by at most `h`. Turning keeps this.
- An odd length has no balanced loop.

> **Note:** Some loops repeat a shorter block and have fewer than n turns.

## Coming Up With The Solution

### Example 1: length two blocks

Take n = 2 and h = 1. The strings +- and -+ are both calm and are turns of each other, so there is 1 pattern. Block length 2 gives (3·A(3) - 2·A(2)) = 3·2 - 2·2 = 2, and dividing by n gives 1.

**Why this example?** It shows the two strip sizes at work on the smallest loop.

### Brute force

Try all 2^n strings and merge turns. With n a million this is hopeless.

### Optimal

By Burnside, average over the n turns the strings that stay the same. Such a string repeats a block of length L dividing n, and there are φ(n/L) turns for each L. The whole string is balanced only if the block is, and then its range is the block's range. A closed walk of range r fits in the strip 0..h from h+1-r starting heights, and in 0..h-1 from h-r. So the difference of the two strips counts each block with range at most h exactly once. In a strip of top t, reflecting at -1 and t+1 gives paths from s to s as Σ C(L, L/2 + m(t+2)) - C(L, L/2 + s+1 + m(t+2)). Summed over s this is (t+2)·A - 2^L. The powers cancel in the difference. The loops over j take at most L steps for each divisor.

## Writing The Solution

Read the input, call `countPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:calm-beacon-loop-patterns-run]]

The time complexity is O(n + σ(n)) and the extra space is O(n).

Common mistake: dividing the number of calm strings by n. Repeated blocks have fewer turns.

**Range at most h, counted over all starts, is one strip minus the next smaller one.**
