## Problem

**How do two blocks of different lengths trade places in an array, in place?**

```text
Input           Output
7 1             6 3 4 5 1 2 7
1 2 3 4 5 6 7
1 2 6 1
```

The stretch `1 2 3 4 5 6` holds lot A `1 2`, middle `3 4 5` and lot B `6`. It becomes `6 3 4 5 1 2`, and crate 7 is outside the stretch.

## Understand The Problem

- The two lots can have different lengths, so swapping crate by crate is not enough.
- The crates between the lots keep their order but may move left or right.

> **Note:** everything outside the stretch from A to the end of B stays.

## Coming Up With The Solution

### Example 1: one long lot and one short lot

Take `1 2 3 4 5` with A = `1 2 3`, middle `4` and B = `5`. Reverse all: `5 4 3 2 1`. The first one crate `5` is B. The middle `4` is one crate. Reverse the last three, `3 2 1`, to get `1 2 3`. The row is `5 4 1 2 3`.

**Why this example?** the reversal of the whole stretch already placed the parts; the small reversals only straighten them.

### Brute force

Move lot B forward one crate at a time, shifting everything in between, and do the same for A. With lots of fifty thousand crates this costs thousands of millions of steps.

### Optimal

Let `end = b + y` and let `mid = b - a - x` be the number of crates between the lots; subtracting two pointers into the same array gives a count of elements. Reverse the range from `a` to `end`. The parts now stand as B, middle, A, each reversed. Reverse the first `y` crates, then the next `mid`, then from there to `end`. Every crate is swapped at most twice.

## Writing The Solution

Read the input, call `exchange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: reversing only the two lots and leaving the middle backwards.

**Reverse the whole, then reverse the parts, and blocks of any sizes trade places.**
