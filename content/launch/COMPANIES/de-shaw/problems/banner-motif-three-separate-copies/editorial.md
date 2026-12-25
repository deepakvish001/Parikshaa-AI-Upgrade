## Problem

**Find the longest block that appears at the start, at the end and once in between, with no letter shared.**

```text
Input             Output
abzzzabqqqzzzab   2 6
```

The string starts and ends with `ab`, and one more `ab` begins at position 6, so the answer is `2 6`. Lengths 3, 4 and 5 fail because the two ends differ.

## Understand The Problem

- The three copies are separate, so `3L` can be at most the length of `s`.
- The middle copy starts at a position from `L+1` to `n-2L+1`, counted from 1.
- Among the starts of the best length, the leftmost one is printed.

> **Note:** Overlapping copies are not allowed. This is the main difference from the usual "border that also appears inside" question.

## Coming Up With The Solution

### Example 1: the long end block has no room

Take `abaxxaxaba`. The longest block at both ends that can fit three times is `aba`, but no third `aba` lies between the ends. The next block at both ends is `a`, and an `a` appears at position 3. So the answer is `1 3`.

**Why this example?** The first block we try fails only because of the middle. Giving up at that point would print the wrong answer.

### Brute force

Try each length from large to small and compare the block at every allowed start. With 200000 letters and long repeats this reaches billions of letter checks.

### Optimal

The Z array stores, for every position `j`, how many letters from `j` match the start of `s`. The ends agree when `z[n-L]` equals `L`. A middle copy exists when some `j` from `L` to `n-2L` (counted from 0) has `z[j]` at least `L`. Now try `L` from `n/3` down. As `L` gets smaller, the window grows on both sides, so one running maximum is enough. At the first good length, scan once for the leftmost start.

## Writing The Solution

Read the input, call `bestMotif`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:banner-motif-three-separate-co-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting the middle copy overlap an end copy, or stopping after the longest end block fails.

**When the window only grows, a running maximum replaces a heavy data structure.**
