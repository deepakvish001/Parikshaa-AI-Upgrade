## Problem

**Choose the height of one straight cut so that its total length inside the discs is largest.**

```text
Input   Output
3       16.000000000
0 5
6 5
20 1
```

The first two discs have centres at heights 0 and 6. At height 3 both are 3 away from the centre, and each is cut for 8.

## Understand The Problem

- Only the height of the cut matters.
- A disc adds `2·√(r² − (t − y)²)` when the cut goes through it.
- A cut that only touches a disc adds 0.

> **Note:** One search over all heights is wrong: far apart discs give several separate humps.

## Coming Up With The Solution

### Example 1: two discs that overlap and one far away

Take discs (0, 2), (2, 2) and (20, 1). Between heights 0 and 2 the first two are both cut. At height 1 each gives `2·√3`, so the total is about 6.93. The far disc alone gives only 2. The answer is about 6.93.

**Why this example?** The best height is at no centre and at no edge, so guessing special heights fails.

### Brute force

Walk over heights in very small steps and add up the chord lengths. With a step fine enough for the needed accuracy this is millions of heights.

### Optimal

One chord length `2·√(r² − (t − y)²)` is a concave function of `t` on `[y − r, y + r]`. A sum of concave functions is concave where all of them are defined. The set of cut discs changes only at `y − r` and `y + r`. So sort these values. On each gap take the discs that cover it. Their total slope only falls, so bisect for the height where it turns from positive to negative, then add the chords there. There are less than 400 gaps.

## Writing The Solution

Read the input, call `bestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-saw-cut-through-discs-run]]

The time complexity is O(n^2 · 50) and the extra space is O(n).

Common mistake: running a ternary search on the whole range, or testing only centres.

**A sum of concave pieces is concave only as long as the same pieces are there.**
