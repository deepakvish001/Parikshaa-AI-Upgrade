## Problem

**How do you apply two range corrections to the same array so that no parcel is corrected twice?**

```text
Input           Output
1               2 11 10 15 20 22
5 10 20 3
8 10 15 20 25
```

The limits are 10 and 20 and the step is 3. The reading 8 becomes 11 and 25 becomes 22. The readings 10, 15 and 20 are inside the range and stay as they are.

## Understand The Problem

- Both rules look at the readings as they were before any change.
- The array passed in must change; a new array would be lost.

> **Note:** a corrected value may be outside the range, even negative, and that is fine.

## Coming Up With The Solution

### Example 1: a jump across the range

Take readings 1 and 9 with lo = 4, hi = 6 and step = 7. The masks are light = True, False and heavy = False, True. Adding gives 8 and 9, subtracting then gives 8 and 2. Had we compared again after adding, 8 would count as heavy and fall back to 1.

**Why this example?** the first parcel lands above the top limit after its correction.

### Brute force

A loop with `if` and `elif` looks at every reading once, so no parcel can take both rules. It is correct, but it is slow Python for what NumPy does in one sweep.

### Optimal

A comparison such as `w < lo` makes a new boolean array that does not change later. So save `light` and `heavy` first. Then `w[light] += step` writes straight into `w`, because an assignment through a mask changes the original. Note that `x = w[light]` on its own would be a copy. Count the True values of the two masks for the answer.

## Writing The Solution

Read the input, call `correct`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the second mask after the first assignment, which lets a light parcel be treated as heavy as well.

**Decide with the old values, then write.**
