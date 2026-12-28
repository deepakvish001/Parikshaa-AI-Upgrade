## Problem

**Guess the area under a curve from its height at random places, and say how far off such a guess usually is.**

```text
Input             Output
1                 14.500000000 1.936491673
4 1 3
2 3 0 0
0 0.5 0.25 0.75
```

The four heights average 7.25 over a width of 2, which gives 14.5. The true area is 16, so the guess is off by 1.5, well in line with an error of 1.94.

## Understand The Problem

- `u` holds numbers from 0 to 1; the places must run from `a` to `b`.
- `f` takes a whole array, so one call is enough.
- The error is about the area, not about the average height.

> **Note:** The error falls with the root of `n`: four times as many random numbers only halve it. It is an estimate too, made from the same few heights.

## Coming Up With The Solution

### Example 1: a ramp

Take $f(x) = 2x$ from 3 to 7 and `u` = 0.25, 0.75. The places are 4 and 6, the heights 8 and 12, the average 10, the area 40. The squares add to 8, so the spread is the root of 8, about 2.83. The error is 4 times 2.83 over the root of 2, exactly 8.

**Why this example?** The map starts at 3 and not at 0, so forgetting the start would show at once.

### Brute force

One loop reads the heights and adds them, a second adds the squared distances. That is right, only slower than NumPy.

### Optimal

The box with the average height and the same width has the area we want on average, because every place is equally likely. So work out the places as `a + (b - a) * u`, call `f` once and multiply the mean by the width. A mean of `n` heights has spread $s / \sqrt{n}$. Multiplying by the width stretches that too.

## Writing The Solution

Read the input, call `guess_area`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `std()` as it is. It divides by `n`; the formula here needs `ddof=1`, and with few points the difference is large.

**A guess from random numbers is only half an answer; its error is the other half.**
