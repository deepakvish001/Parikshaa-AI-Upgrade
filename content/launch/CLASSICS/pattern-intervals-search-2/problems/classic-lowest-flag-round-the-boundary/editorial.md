## Problem

**Find the smallest value in a sorted list, with repeats, that has been rotated.**

```text
Input           Output
7               1
3 3 3 3 1 2 3
```

The heights 3 3 3 3 1 2 3 come from 1 2 3 3 3 3 3 with a cut in the middle. The smallest height is 1.

## Understand The Problem

- The list is sorted going round the circle, with at most one place where it drops.
- Heights may repeat and may be negative.
- With no drop at all, every height is equal or the first is the smallest.

> **Note:** Comparing with the last pole of the range works even when the range is not rotated. Comparing with the first pole does not.

## Coming Up With The Solution

### Example 1: a short circle with repeats

Take 4 4 5 1 4 with positions 0 to 4. The middle is position 2, height 5, larger than the end 4, so go right: range 3 to 4. The middle is position 3, height 1, smaller than 4, so the range shrinks to 3. The answer is 1.

**Why this example?** The end value repeats at the start, yet one strict comparison is enough to choose a side.

### Brute force

Try each pole as the start and check that the list never drops from there. This can cost about 5 billion comparisons.

### Optimal

Keep a range that surely holds the smallest value. If the middle is larger than the end, the drop is after the middle. If it is smaller, the middle part up to the end is sorted, so the smallest is at the middle or before. If they are equal, remove the end: the middle still holds that value, so nothing is lost. The last case removes only one pole, so a list of equal values with one smaller pole takes about n steps.

## Writing The Solution

Read the input, call `lowestFlag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-lowest-flag-round-the-run]]

The time complexity is O(log n) on usual lists, O(n) in the worst case and the extra space is O(1).

Common mistake: writing `<=` to send an equal middle to the left side. The drop can sit on the right, as in 2 2 2 0 2.

**When a comparison tells nothing, remove one item that has a copy, and keep the answer safe.**
