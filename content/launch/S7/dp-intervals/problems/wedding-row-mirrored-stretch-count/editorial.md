## Problem

**Count the stretches of at least 2 chairs that read the same both ways.**

```text
Input   Output
abba    2
```

In `abba` the pair `bb` in the middle is mirrored. The whole row is mirrored too, because its ends are `a` and `a` and its inside is `bb`. No other stretch works, so the count is 2.

## Understand The Problem

- `s[i]` is the turban colour of chair `i`.
- A stretch is a run of neighbouring chairs, fixed by its first and last chair.
- Single chairs are not counted.

> **Note:** Equal stretches at different places are counted separately.

## Coming Up With The Solution

### Example 1: a row with a mirror inside a mirror

Take `xyxyx`. The stretches `xyx` (chairs 1-3), `yxy` (2-4) and `xyx` (3-5) are mirrored, because their ends match and one letter sits inside. The whole row `xyxyx` has ends `x`, and its inside `yxy` is mirrored, so it counts too. The total is 4.

**Why this example?** The long stretch is decided by one look at a shorter one. That reuse is the whole trick.

### Brute force

Take every start and end, then compare letters from both sides. With 2000 chairs there are about 2 million stretches, and each check can take 1000 steps.

### Optimal

A stretch from `i` to `j` is mirrored when `s[i] = s[j]` and the inside from `i+1` to `j-1` is mirrored. Very short stretches need only the end letters. Go by the right end `j` and keep one row. Going through `i` from left to right, `pal[i+1]` still holds the value of `j-1`, which is the inside we need. Add 1 for every true value.

## Writing The Solution

Read the input, call `countMirrored`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-row-mirrored-stretch-c-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: filling the table row by row from the top, so the inside stretch is read before it is computed.

**In range problems, solve the inside before the outside.**
